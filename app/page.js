import Link from 'next/link';
import {
  Trophy,
  Users,
  Newspaper,
  Target,
  Star,
  TrendingUp,
} from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      {/* Header Hero */}
      <section className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Fantacalcio
              <span className="block text-yellow-300">Pro</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
              La piattaforma definitiva per il Fantacalcio. Gestisci la tua
              squadra, partecipa alle aste live e sfida i tuoi amici in leghe
              competitive.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/auth/register"
                className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-3 px-8 rounded-lg text-lg transition-colors duration-200"
              >
                Inizia Ora
              </Link>
              <Link
                href="/leagues"
                className="bg-transparent hover:bg-white/10 border-2 border-white text-white font-bold py-3 px-8 rounded-lg text-lg transition-colors duration-200"
              >
                Esplora Leghe
              </Link>
            </div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-yellow-400 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-32 h-32 bg-blue-400 rounded-full opacity-20 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-green-400 rounded-full opacity-20 animate-pulse delay-500"></div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Perché Scegliere Fantacalcio Pro?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Un&apos;esperienza completa e moderna per tutti gli appassionati
              di Fantacalcio
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trophy className="w-8 h-8 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Modalità Multiple
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Supporta sia il Fantacalcio Classic che il Mantra, con regole
                completamente configurabili per ogni lega.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Leghe Private
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Crea leghe private con i tuoi amici, gestisci inviti e
                personalizza le regole secondo le tue preferenze.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Aste Live
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Partecipa ad aste in tempo reale con timer, rilanci automatici e
                chat integrata per un&apos;esperienza coinvolgente.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-yellow-100 dark:bg-yellow-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-yellow-600 dark:text-yellow-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Calcolo Punteggi
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Sistema di calcolo automatico dei punteggi con supporto per
                entrambe le modalità e statistiche dettagliate.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Newspaper className="w-8 h-8 text-red-600 dark:text-red-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Portale Editoriale
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Notizie, guide e pagelle aggiornate per tenerti sempre informato
                sul mondo del calcio.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Live Score
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Segui i punteggi in tempo reale durante le partite e monitora la
                classifica della tua lega.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                1000+
              </div>
              <div className="text-gray-600 dark:text-gray-400">
                Utenti Attivi
              </div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-green-600 dark:text-green-400 mb-2">
                500+
              </div>
              <div className="text-gray-600 dark:text-gray-400">
                Leghe Create
              </div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-purple-600 dark:text-purple-400 mb-2">
                2000+
              </div>
              <div className="text-gray-600 dark:text-gray-400">Giocatori</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-yellow-600 dark:text-yellow-400 mb-2">
                50+
              </div>
              <div className="text-gray-600 dark:text-gray-400">Articoli</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Pronto a Iniziare la Tua Avventura?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Unisciti a migliaia di appassionati e dimostra di essere il miglior
            manager di Fantacalcio!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/auth/register"
              className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-4 px-8 rounded-lg text-lg transition-colors duration-200"
            >
              Crea Account Gratuito
            </Link>
            <Link
              href="/leagues"
              className="bg-transparent hover:bg-white/10 border-2 border-white text-white font-bold py-4 px-8 rounded-lg text-lg transition-colors duration-200"
            >
              Esplora Leghe
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">Fantacalcio Pro</h3>
              <p className="text-gray-400">
                La piattaforma definitiva per il Fantacalcio italiano.
              </p>
            </div>
            <div>
              <h4 className="text-md font-semibold mb-4">Gioco</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link
                    href="/leagues"
                    className="hover:text-white transition-colors"
                  >
                    Leghe
                  </Link>
                </li>
                <li>
                  <Link
                    href="/players"
                    className="hover:text-white transition-colors"
                  >
                    Giocatori
                  </Link>
                </li>
                <li>
                  <Link
                    href="/auctions"
                    className="hover:text-white transition-colors"
                  >
                    Aste
                  </Link>
                </li>
                <li>
                  <Link
                    href="/scores"
                    className="hover:text-white transition-colors"
                  >
                    Punteggi
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-md font-semibold mb-4">Editoriale</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link
                    href="/news"
                    className="hover:text-white transition-colors"
                  >
                    Notizie
                  </Link>
                </li>
                <li>
                  <Link
                    href="/guides"
                    className="hover:text-white transition-colors"
                  >
                    Guide
                  </Link>
                </li>
                <li>
                  <Link
                    href="/pagelle"
                    className="hover:text-white transition-colors"
                  >
                    Pagelle
                  </Link>
                </li>
                <li>
                  <Link
                    href="/analysis"
                    className="hover:text-white transition-colors"
                  >
                    Analisi
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-md font-semibold mb-4">Supporto</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link
                    href="/help"
                    className="hover:text-white transition-colors"
                  >
                    Aiuto
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="hover:text-white transition-colors"
                  >
                    Contatti
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms"
                    className="hover:text-white transition-colors"
                  >
                    Termini
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy"
                    className="hover:text-white transition-colors"
                  >
                    Privacy
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Fantacalcio Pro. Tutti i diritti riservati.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
