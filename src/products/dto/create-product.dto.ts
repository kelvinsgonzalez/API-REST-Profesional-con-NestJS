import { IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateProductDto {
  @ApiProperty({ example: 'Guitarra Acústica' })
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @ApiPropertyOptional({ example: 'Cuerpo de madera, cuerdas de acero' })
  @IsString()
  @IsOptional()
  descripcion?: string;

  @ApiProperty({ example: 299.99, minimum: 0 })
  @IsNumber()
  @Min(0)
  precio: number;

  @ApiProperty({ example: 10, minimum: 0 })
  @IsNumber()
  @Min(0)
  stock: number;

  @ApiProperty({ example: 'GUIT-001' })
  @IsString()
  @IsNotEmpty()
  sku: string;
}
