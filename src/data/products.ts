import { Product } from '@/types';

export const products: Product[] = [
  // Coxinhas
  {
    id: 'coxinha-frango',
    name: 'Coxinha de Frango',
    description: 'Deliciosa coxinha tradicional recheada com frango desfiado temperado e catupiry',
    price: 4.50,
    image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/50cb9693-9d07-4996-9e0b-ac9a602c50cd.png',
    category: 'coxinha',
    available: true
  },
  {
    id: 'coxinha-queijo',
    name: 'Coxinha de Queijo',
    description: 'Coxinha cremosa recheada com queijo mussarela derretido',
    price: 4.00,
    image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/18a9f30e-8a06-4401-a0da-f7e69a4a9043.png',
    category: 'coxinha',
    available: true
  },
  {
    id: 'coxinha-camarao',
    name: 'Coxinha de Camarão',
    description: 'Coxinha especial com recheio de camarão refogado e temperos especiais',
    price: 6.50,
    image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/ebb8fe83-153e-4c4f-96c5-1728457a7314.png',
    category: 'coxinha',
    available: true
  },
  
  // Pastéis
  {
    id: 'pastel-carne',
    name: 'Pastel de Carne',
    description: 'Pastel crocante recheado com carne moída temperada e cebola',
    price: 5.00,
    image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/84378efd-c325-4eaa-b985-224020a00a09.png',
    category: 'pastel',
    available: true
  },
  {
    id: 'pastel-queijo',
    name: 'Pastel de Queijo',
    description: 'Pastel tradicional com muito queijo mussarela derretido',
    price: 4.50,
    image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/5432b42d-ddc8-4f2d-ab46-233ed9e11a0d.png',
    category: 'pastel',
    available: true
  },
  {
    id: 'pastel-palmito',
    name: 'Pastel de Palmito',
    description: 'Pastel vegetariano com palmito refogado e temperos',
    price: 5.50,
    image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/b3499830-fca2-49c7-9e88-ae7ae43f83d6.png',
    category: 'pastel',
    available: true
  },
  
  // Esfihas
  {
    id: 'esfiha-carne',
    name: 'Esfiha de Carne',
    description: 'Esfiha aberta com carne moída temperada com especiarias árabes',
    price: 3.50,
    image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/c7ae604b-82d2-4a5f-8dac-feeda0cd2123.png',
    category: 'esfiha',
    available: true
  },
  {
    id: 'esfiha-queijo',
    name: 'Esfiha de Queijo',
    description: 'Esfiha com queijo derretido e orégano',
    price: 3.00,
    image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/002e44d2-a586-4f30-b50e-9818a93cecfd.png',
    category: 'esfiha',
    available: true
  },
  {
    id: 'esfiha-frango-catupiry',
    name: 'Esfiha de Frango com Catupiry',
    description: 'Esfiha fechada com frango desfiado e catupiry cremoso',
    price: 4.00,
    image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/d7ffdf9a-3cb6-44cd-bc45-6f9271729f19.png',
    category: 'esfiha',
    available: true
  },
  
  // Empadas
  {
    id: 'empada-frango',
    name: 'Empada de Frango',
    description: 'Empada tradicional com frango desfiado e azeitonas',
    price: 5.50,
    image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/4258925e-23cf-4c43-8ef0-cf338d36c2df.png',
    category: 'empada',
    available: true
  },
  {
    id: 'empada-camarao',
    name: 'Empada de Camarão',
    description: 'Empada gourmet recheada com camarão e cream cheese',
    price: 7.00,
    image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/e5c798bc-55b7-439d-b920-6908a8fb8f97.png',
    category: 'empada',
    available: true
  },
  
  // Pão de Açúcar
  {
    id: 'pao-de-acucar-queijo',
    name: 'Pão de Açúcar de Queijo',
    description: 'Pãozinho doce recheado com queijo cremoso',
    price: 3.50,
    image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/0d48e8b7-df8f-4307-8d85-487aea0ee61b.png',
    category: 'pao-de-acucar',
    available: true
  },
  {
    id: 'pao-de-acucar-goiabada',
    name: 'Pão de Açúcar de Goiabada',
    description: 'Pão doce tradicional com goiabada cremosa',
    price: 3.00,
    image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/a1c1c73b-93de-47d1-8ebe-f8b2ab1b5758.png',
    category: 'pao-de-acucar',
    available: true
  },
  
  // Outros
  {
    id: 'bolinha-queijo',
    name: 'Bolinha de Queijo',
    description: 'Bolinha crocante por fora e cremosa por dentro, recheada com queijo',
    price: 2.50,
    image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/13bc516d-8f92-453a-8fec-0732eeb0859b.png',
    category: 'outros',
    available: true
  },
  {
    id: 'risole-camarao',
    name: 'Risole de Camarão',
    description: 'Risole empanado com recheio cremoso de camarão',
    price: 6.00,
    image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/df6b5715-940a-4d39-9a29-790bc514851c.png',
    category: 'outros',
    available: true
  }
];

export const categories = [
  { id: 'todos', name: 'Todos' },
  { id: 'coxinha', name: 'Coxinhas' },
  { id: 'pastel', name: 'Pastéis' },
  { id: 'esfiha', name: 'Esfihas' },
  { id: 'empada', name: 'Empadas' },
  { id: 'pao-de-acucar', name: 'Pão de Açúcar' },
  { id: 'outros', name: 'Outros' }
];