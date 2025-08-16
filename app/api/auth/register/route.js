import { NextResponse } from 'next/server';
import { connectDB } from '../../../../lib/database';
import User from '../../../../models/User';

export async function POST(request) {
  try {
    await connectDB();

    const { name, email, password } = await request.json();

    // Validazione base
    if (!name || !email || !password) {
      return NextResponse.json(
        { error: 'Nome, email e password sono obbligatori' },
        { status: 400 }
      );
    }

    // Controlla se l'utente esiste già
    const existingUser = await User.findByEmail(email);
    if (existingUser) {
      return NextResponse.json(
        { error: 'Utente già registrato con questa email' },
        { status: 409 }
      );
    }

    // Crea nuovo utente
    const user = await User.createWithPassword({
      name,
      email,
      password,
    });

    return NextResponse.json(
      {
        message: 'Utente registrato con successo',
        user: user.toPublicJSON(),
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Errore registrazione:', error);
    return NextResponse.json(
      { error: 'Errore interno del server' },
      { status: 500 }
    );
  }
}
