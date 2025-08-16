const { DataTypes } = require('sequelize');
const { sequelize } = require('../lib/database');

/**
 * Modello Article per la gestione degli articoli editoriali
 */
const Article = sequelize.define(
  'Article',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    slug: {
      type: DataTypes.STRING(200),
      allowNull: false,
      unique: true,
      validate: {
        len: [3, 200],
        is: /^[a-z0-9-]+$/,
      },
    },
    title: {
      type: DataTypes.STRING(200),
      allowNull: false,
      validate: {
        len: [5, 200],
      },
    },
    subtitle: {
      type: DataTypes.STRING(300),
      allowNull: true,
      validate: {
        len: [0, 300],
      },
    },
    excerpt: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    bodyMD: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    bodyHTML: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    authorId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id',
      },
    },
    type: {
      type: DataTypes.ENUM(
        'NEWS',
        'GUIDE',
        'PAGELLE',
        'ANALYSIS',
        'INTERVIEW',
        'OPINION'
      ),
      defaultValue: 'NEWS',
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM('DRAFT', 'PUBLISHED', 'ARCHIVED'),
      defaultValue: 'DRAFT',
      allowNull: false,
    },
    publishedAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    // SEO e metadati
    metaTitle: {
      type: DataTypes.STRING(60),
      allowNull: true,
      validate: {
        len: [0, 60],
      },
    },
    metaDescription: {
      type: DataTypes.STRING(160),
      allowNull: true,
      validate: {
        len: [0, 160],
      },
    },
    keywords: {
      type: DataTypes.ARRAY(DataTypes.STRING),
      defaultValue: [],
    },
    tags: {
      type: DataTypes.ARRAY(DataTypes.STRING),
      defaultValue: [],
    },
    // Immagini e media
    coverUrl: {
      type: DataTypes.STRING(500),
      allowNull: true,
    },
    coverAlt: {
      type: DataTypes.STRING(200),
      allowNull: true,
    },
    images: {
      type: DataTypes.JSONB,
      defaultValue: [],
    },
    // Statistiche e engagement
    stats: {
      type: DataTypes.JSONB,
      defaultValue: {
        views: 0,
        uniqueViews: 0,
        shares: 0,
        likes: 0,
        comments: 0,
        readingTime: 0,
      },
    },
    // Configurazione
    isFeatured: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    isSticky: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    allowComments: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    isPremium: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    // Relazioni e riferimenti
    relatedArticles: {
      type: DataTypes.ARRAY(DataTypes.UUID),
      defaultValue: [],
    },
    playerIds: {
      type: DataTypes.ARRAY(DataTypes.UUID),
      defaultValue: [],
    },
    teamNames: {
      type: DataTypes.ARRAY(DataTypes.STRING),
      defaultValue: [],
    },
    // Metadati tecnici
    language: {
      type: DataTypes.STRING(10),
      defaultValue: 'it',
      validate: {
        isIn: [['it', 'en']],
      },
    },
    version: {
      type: DataTypes.INTEGER,
      defaultValue: 1,
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    tableName: 'articles',
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ['slug'],
      },
      {
        fields: ['type'],
      },
      {
        fields: ['status'],
      },
      {
        fields: ['publishedAt'],
      },
      {
        fields: ['authorId'],
      },
      {
        fields: ['isFeatured'],
      },
      {
        fields: ['tags'],
      },
    ],
  }
);

/**
 * Metodi di istanza
 */
Article.prototype.isPublished = function () {
  return this.status === 'PUBLISHED' && this.publishedAt !== null;
};

Article.prototype.isDraft = function () {
  return this.status === 'DRAFT';
};

Article.prototype.isArchived = function () {
  return this.status === 'ARCHIVED';
};

Article.prototype.publish = function () {
  this.status = 'PUBLISHED';
  this.publishedAt = new Date();
  return this.save();
};

Article.prototype.unpublish = function () {
  this.status = 'DRAFT';
  this.publishedAt = null;
  return this.save();
};

Article.prototype.archive = function () {
  this.status = 'ARCHIVED';
  return this.save();
};

Article.prototype.getReadingTime = function () {
  if (this.stats.readingTime > 0) {
    return this.stats.readingTime;
  }

  // Calcola il tempo di lettura basato sul contenuto
  const wordsPerMinute = 200;
  const wordCount = this.bodyMD.split(/\s+/).length;
  return Math.ceil(wordCount / wordsPerMinute);
};

Article.prototype.getExcerpt = function (maxLength = 200) {
  if (this.excerpt) {
    return this.excerpt.length > maxLength
      ? this.excerpt.substring(0, maxLength) + '...'
      : this.excerpt;
  }

  // Genera excerpt dal body se non presente
  const plainText = this.bodyMD.replace(/[#*`]/g, '');
  return plainText.length > maxLength
    ? plainText.substring(0, maxLength) + '...'
    : plainText;
};

Article.prototype.incrementViews = function () {
  this.stats.views += 1;
  return this.save();
};

Article.prototype.addTag = function (tag) {
  if (!this.tags.includes(tag)) {
    this.tags.push(tag);
    return this.save();
  }
  return Promise.resolve(this);
};

Article.prototype.removeTag = function (tag) {
  this.tags = this.tags.filter(t => t !== tag);
  return this.save();
};

/**
 * Metodi di classe
 */
Article.findBySlug = function (slug) {
  return this.findOne({
    where: { slug, status: 'PUBLISHED' },
    include: ['author'],
  });
};

Article.findPublished = function (limit = 20, offset = 0) {
  return this.findAll({
    where: { status: 'PUBLISHED' },
    include: ['author'],
    order: [['publishedAt', 'DESC']],
    limit,
    offset,
  });
};

Article.findByType = function (type, limit = 20) {
  return this.findAll({
    where: { type, status: 'PUBLISHED' },
    include: ['author'],
    order: [['publishedAt', 'DESC']],
    limit,
  });
};

Article.findFeatured = function (limit = 5) {
  return this.findAll({
    where: {
      status: 'PUBLISHED',
      isFeatured: true,
    },
    include: ['author'],
    order: [['publishedAt', 'DESC']],
    limit,
  });
};

Article.findByTag = function (tag, limit = 20) {
  return this.findAll({
    where: {
      status: 'PUBLISHED',
      tags: { [sequelize.Op.contains]: [tag] },
    },
    include: ['author'],
    order: [['publishedAt', 'DESC']],
    limit,
  });
};

Article.search = function (query, limit = 20) {
  return this.findAll({
    where: {
      status: 'PUBLISHED',
      [sequelize.Op.or]: [
        { title: { [sequelize.Op.iLike]: `%${query}%` } },
        { subtitle: { [sequelize.Op.iLike]: `%${query}%` } },
        { excerpt: { [sequelize.Op.iLike]: `%${query}%` } },
        { bodyMD: { [sequelize.Op.iLike]: `%${query}%` } },
        { tags: { [sequelize.Op.contains]: [query] } },
      ],
    },
    include: ['author'],
    order: [['publishedAt', 'DESC']],
    limit,
  });
};

Article.getRecent = function (days = 7, limit = 10) {
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - days);

  return this.findAll({
    where: {
      status: 'PUBLISHED',
      publishedAt: { [sequelize.Op.gte]: cutoffDate },
    },
    include: ['author'],
    order: [['publishedAt', 'DESC']],
    limit,
  });
};

Article.getPopular = function (days = 30, limit = 10) {
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - days);

  return this.findAll({
    where: {
      status: 'PUBLISHED',
      publishedAt: { [sequelize.Op.gte]: cutoffDate },
    },
    include: ['author'],
    order: [['stats.views', 'DESC']],
    limit,
  });
};

Article.createDraft = function (authorId, data) {
  return this.create({
    ...data,
    authorId,
    status: 'DRAFT',
    slug: this.generateSlug(data.title),
  });
};

Article.generateSlug = function (title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
};

module.exports = Article;
