import { NextResponse } from 'next/server';
import { connectDB } from '../../../../lib/database';
import User from '../../../../models/User';

export async function POST(request) {
  try {
    await connectDB();

    const { email, password } = await request.json();

    // Validazione base
    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email e password sono obbligatori' },
        { status: 400 }
      );
    }

    // Trova l'utente
    const user = await User.findByEmail(email);
    if (!user) {
      return NextResponse.json(
        { error: 'Credenziali non valide' },
        { status: 401 }
      );
    }

    // Verifica password
    const isValidPassword = await user.validatePassword(password);
    if (!isValidPassword) {
      return NextResponse.json(
        { error: 'Credenziali non valide' },
        { status: 401 }
      );
    }

    // Aggiorna ultimo login
    user.lastLoginAt = new Date();
    await user.save();

    return NextResponse.json({
      message: 'Login effettuato con successo',
      user: user.toPublicJSON(),
    });
  } catch (error) {
    console.error('Errore login:', error);
    return NextResponse.json(
      { error: 'Errore interno del server' },
      { status: 500 }
    );
  }
}
