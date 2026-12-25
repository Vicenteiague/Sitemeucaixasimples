import { buildWhatsAppUrl } from '../utils/format';

export const APP_URL = 'https://caixasimples20.vercel.app/';
export const WHATSAPP_PHONE_DIGITS = '5567993174612';
export const WHATSAPP_DISPLAY = '(67) 99317-4612';
export const WHATSAPP_MESSAGE = 'Olá! Quero saber mais sobre o Meu Caixa Simples.';
export const WHATSAPP_URL = buildWhatsAppUrl(WHATSAPP_PHONE_DIGITS, WHATSAPP_MESSAGE);

export interface NavLinkItem {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Recursos', href: '#recursos' },
  { label: 'Benefícios', href: '#beneficios' },
  { label: 'Como funciona', href: '#como-funciona' },
  { label: 'Dúvidas', href: '#duvidas' },
];

export const OFFER_HIGHLIGHTS: string[] = [
  '7 dias grátis',
  'Sem cartão de crédito',
  'Funciona offline',
  'Cancele quando quiser',
];

export interface TransactionItem {
  id: string;
  label: string;
  amount: number;
}

export const HERO_MOCKUP_DATA = {
  appName: 'Meu Caixa Simples',
  syncStatus: 'Sincronizado',
  profitLabel: 'Lucro do mês',
  profitValue: 4820,
  trendText: '18% vs. mês anterior',
  salesLabel: 'Vendas',
  salesValue: 7940,
  expensesLabel: 'Despesas',
  expensesValue: 3120,
  transactions: [
    { id: 'tx-1', label: 'Venda · Pix', amount: 240 },
    { id: 'tx-2', label: 'Despesa · Fornecedor', amount: -89.9 },
    { id: 'tx-3', label: 'Venda · Dinheiro', amount: 135 },
  ] satisfies TransactionItem[],
  disclaimer: 'Tela ilustrativa com valores de exemplo',
};

export const DAILY_MOCKUP_DATA = {
  profitLabel: 'Lucro de hoje',
  profitValue: 312,
  goalPercent: 68,
  goalLabel: 'Meta do mês: 68% atingida',
  salesLabel: 'Vendas hoje',
  salesValue: 540,
  topProductLabel: 'Mais vendido',
  topProductValue: 'Kit Dona de Casa',
  disclaimer: 'Tela ilustrativa com valores de exemplo',
};

export type FeatureIconKey =
  | 'wallet'
  | 'package'
  | 'calculator'
  | 'chart'
  | 'cloud'
  | 'wifi-off';

export interface FeatureItem {
  id: string;
  icon: FeatureIconKey;
  title: string;
  description: string;
}

export const FEATURES: FeatureItem[] = [
  {
    id: 'vendas-despesas',
    icon: 'wallet',
    title: 'Vendas e despesas',
    description:
      'Registre entradas e saídas em segundos, direto do celular: dinheiro, Pix, cartão e até fiado.',
  },
  {
    id: 'produtos-margem',
    icon: 'package',
    title: 'Produtos com margem',
    description:
      'Cadastre custo e preço de cada produto e veja o lucro e a margem de cada um, em reais e em %.',
  },
  {
    id: 'calculadora-preco',
    icon: 'calculator',
    title: 'Calculadora de preço',
    description:
      'Informe o custo e a margem que quer ganhar: o app sugere o preço à vista e no cartão, já com a taxa.',
  },
  {
    id: 'relatorios-lucro',
    icon: 'chart',
    title: 'Relatórios de lucro',
    description:
      'Desempenho do dia, da semana e do mês, com meta mensal e o produto que mais vende.',
  },
  {
    id: 'backup-sincronizacao',
    icon: 'cloud',
    title: 'Backup e sincronização',
    description:
      'Com a conta criada, seus dados ficam salvos e sincronizados, mesmo se trocar de celular.',
  },
  {
    id: 'funciona-offline',
    icon: 'wifi-off',
    title: 'Funciona offline',
    description:
      'Use mesmo sem internet, perfeito para feira, entrega e loja. Sincroniza quando a conexão voltar.',
  },
];

export const BENEFITS: string[] = [
  'Saiba exatamente quanto entrou e saiu todos os dias',
  'Descubra qual produto realmente dá lucro',
  'Acabe com a confusão de anotar em caderno ou papel',
  'Tome decisões baseadas em dados, não em achismo',
  'Tenha controle total do seu caixa em poucos toques',
];

export interface StepItem {
  number: string;
  title: string;
  description: string;
}

export const STEPS: StepItem[] = [
  {
    number: '1',
    title: 'Cadastre-se grátis',
    description: 'Crie sua conta em menos de 1 minuto e ganhe 7 dias de teste completo.',
  },
  {
    number: '2',
    title: 'Registre vendas e despesas',
    description: 'Use os botões rápidos para lançar tudo: venda, despesa, Pix e fiado.',
  },
  {
    number: '3',
    title: 'Veja seu lucro',
    description: 'Acompanhe os relatórios e saiba, todo dia, quanto o negócio lucrou.',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'cartao',
    question: 'Preciso de cartão de crédito para testar?',
    answer:
      'Não. O teste de 7 dias é completo e não pede cartão. Você só assina se quiser continuar depois.',
  },
  {
    id: 'preco',
    question: 'Quanto custa depois do teste?',
    answer:
      'R$ 29,90 por mês, sem fidelidade. Você pode cancelar quando quiser e continuar usando até o fim do mês pago.',
  },
  {
    id: 'offline',
    question: 'Funciona sem internet?',
    answer:
      'Sim. Você registra vendas e despesas offline e o app sincroniza quando a conexão voltar, desde que tenha criado sua conta.',
  },
  {
    id: 'negocio',
    question: 'Serve para o meu tipo de negócio?',
    answer:
      'Serve para lojas, salões, lanchonetes, vendedores, prestadores de serviço e qualquer pequeno negócio que queira saber quanto lucra de verdade.',
  },
  {
    id: 'suporte',
    question: 'Como falo com o suporte?',
    answer: `Pelo WhatsApp ${WHATSAPP_DISPLAY}, direto com a equipe do Meu Caixa Simples.`,
  },
];

export type LegalDocKey = 'termos' | 'privacidade';

export interface LegalDocContent {
  title: string;
  updatedAt: string;
  paragraphs: string[];
}

export const LEGAL_DOCS: Record<LegalDocKey, LegalDocContent> = {
  termos: {
    title: 'Termos de Uso',
    updatedAt: 'Meu Caixa Simples',
    paragraphs: [
      'O Meu Caixa Simples oferece ferramentas de controle financeiro voltadas a pequenos empreendedores, permitindo o registro de vendas, despesas, produtos, margens e relatórios.',
      'O período de teste gratuito tem duração de 7 dias, sem necessidade de cartão de crédito. Após o teste, a assinatura custa R$ 29,90/mês, sem fidelidade e com cancelamento permitido a qualquer momento, mantendo o acesso até o fim do ciclo pago.',
      'A utilização offline depende do armazenamento local do dispositivo. Para backup e sincronização entre aparelhos, é necessário criar uma conta e manter conexão periódica à internet.',
      `Em caso de dúvidas sobre planos, uso ou cancelamento, entre em contato pelo WhatsApp ${WHATSAPP_DISPLAY}.`,
    ],
  },
  privacidade: {
    title: 'Política de Privacidade',
    updatedAt: 'Meu Caixa Simples',
    paragraphs: [
      'Respeitamos a privacidade dos dados do seu negócio e tratamos as informações cadastradas em conformidade com a Lei Geral de Proteção de Dados (LGPD).',
      'As informações financeiras e cadastrais registradas no aplicativo são utilizadas exclusivamente para exibir relatórios, margens, backups e sincronização da sua conta.',
      'Não vendemos nem compartilhamos seus dados comerciais com terceiros para fins publicitários.',
      `Para solicitar esclarecimentos, exportação ou exclusão dos seus dados, fale com nossa equipe pelo WhatsApp ${WHATSAPP_DISPLAY}.`,
    ],
  },
};
