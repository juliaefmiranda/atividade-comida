import 'dotenv/config';
import pkg from '@prisma/client';
const { PrismaClient } = pkg;
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
    console.log('🌱 Iniciando seed...');

    await prisma.food.deleteMany();

    await prisma.food.createMany({
        data: [
            {
                name: 'Bruschetta de Tomate',
                description:
                    'Fatias de pão italiano tostado com tomate, alho, manjericão e azeite.',
                price: 18.5,
                category: 'entrada',
                available: true,
            },
            {
                name: 'Salada Caesar',
                description: 'Alface americana, frango grelhado, croutons e molho caesar.',
                price: 29.9,
                category: 'entrada',
                available: true,
            },
            {
                name: 'Feijoada Completa',
                description: 'Feijoada tradicional com arroz, couve, farofa e laranja.',
                price: 45.0,
                category: 'prato principal',
                available: true,
            },
            {
                name: 'Lasanha à Bolonhesa',
                description: 'Lasanha de massa fresca com molho bolonhesa e queijo gratinado.',
                price: 38.9,
                category: 'prato principal',
                available: true,
            },
            {
                name: 'Filé de Frango Grelhado',
                description: 'Filé de frango grelhado acompanhado de arroz e legumes.',
                price: 32.0,
                category: 'prato principal',
                available: false,
            },
            {
                name: 'Hambúrguer Artesanal',
                description:'Hambúrguer de carne bovina com queijo, alface, tomate e pão artesanal.',
                price: 34.5,
                category: 'prato principal',
                available: true,
            },
            {
                name: 'Pizza Margherita',
                description: 'Pizza com molho de tomate, mussarela, manjericão e azeite.',
                price: 42.0,
                category: 'prato principal',
                available: true,
            },
            {
                name: 'Pudim de Leite',
                description: 'Pudim tradicional de leite condensado com calda de caramelo.',
                price: 14.0,
                category: 'sobremesa',
                available: true,
            },
            {
                name: 'Brownie com Sorvete',
                description: 'Brownie de chocolate servido com uma bola de sorvete de creme.',
                price: 19.9,
                category: 'sobremesa',
                available: true,
            },
            {
                name: 'Suco Natural de Laranja',
                description: 'Suco de laranja natural feito na hora.',
                price: 8.5,
                category: 'bebida',
                available: true,
            },
        ],
    });

    console.log('✅ Seed concluído!');
}

main()
    .catch((e) => {
        console.error('❌ Erro no seed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
