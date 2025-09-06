import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from '../../app.module';
import { ProductsService } from '../../products/products.service';

async function bootstrap() {
  const appCtx = await NestFactory.createApplicationContext(AppModule);
  const service = appCtx.get(ProductsService);

  const demo = [
    { nombre: 'Guitarra Acústica', descripcion: 'Cuerpo de madera, 6 cuerdas', precio: 299.99, stock: 10, sku: 'GUIT-001' },
    { nombre: 'Bajo Eléctrico', descripcion: '4 cuerdas, activo', precio: 499.50, stock: 5, sku: 'BASS-001' },
    { nombre: 'Teclado MIDI', descripcion: '49 teclas', precio: 199.00, stock: 12, sku: 'MIDI-049' },
    { nombre: 'Micrófono Dinámico', descripcion: 'Para voz en vivo', precio: 89.90, stock: 25, sku: 'MIC-100' }
  ];

  for (const p of demo) {
    try {
      await service.create(p as any);
      console.log('Seeded:', p.sku);
    } catch (e) {
      console.log('Skip (posible duplicado):', p.sku);
    }
  }

  await appCtx.close();
}

bootstrap().catch((e) => {
  console.error(e);
  process.exit(1);
});
