import { NextRequest, NextResponse } from 'next/server';
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';
    if (name.length < 2 || name.length > 80) return NextResponse.json({ error: 'El nombre debe tener entre 2 y 80 caracteres.' }, { status: 400 });
    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ error: 'Ingresá un correo electrónico válido.' }, { status: 400 });
    if (message.length < 10 || message.length > 2000) return NextResponse.json({ error: 'El mensaje debe tener entre 10 y 2000 caracteres.' }, { status: 400 });
    // Demo académica: valida y procesa la solicitud, pero no envía correos sin integrar un proveedor externo.
    return NextResponse.json({ ok: true, message: '¡Gracias! El formulario recibió tu mensaje correctamente. Para habilitar el envío real, falta conectar un servicio de correo.' }, { status: 200 });
  } catch {
    return NextResponse.json({ error: 'La solicitud no tiene un formato válido.' }, { status: 400 });
  }
}
