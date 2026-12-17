<script setup>
import { ref } from 'vue'
import LumeLogo from '@/components/LumeLogo.vue'
import {
  AlertCircle,
  ArrowRight,
  BarChart3,
  Building2,
  Calculator,
  Check,
  ChevronDown,
  FileSpreadsheet,
  Menu,
  ShieldCheck,
  TrendingUp,
  Wallet,
  X,
} from 'lucide-vue-next'

const mobileMenuOpen = ref(false)
const openFaq = ref(0)

const toggleFaq = (index) => {
  openFaq.value = openFaq.value === index ? null : index
}

const closeMobileMenu = () => {
  mobileMenuOpen.value = false
}

const faqs = [
  {
    question: 'O Lume substitui o meu contador?',
    answer:
      'Não. O Lume atua como um painel de inteligência e pré-contabilidade. Ele traduz seus números para o dia a dia e organiza tudo em um clique para facilitar o trabalho do seu contador.',
  },
  {
    question: 'Já funciona para MEI e Simples Nacional?',
    answer:
      'Sim. O Lume foi desenhado pensando na rotina de MEIs e micro e pequenas empresas do Simples Nacional, já considerando as transições da Reforma Tributária.',
  },
  {
    question: 'Como funciona o acesso para escritórios de contabilidade?',
    answer:
      'O escritório escolhe um plano fixo mensal de acordo com o volume de CNPJs da carteira (a partir de 15 empresas) e acompanha alertas, divergências e fechamentos em um único painel.',
  },
  {
    question: 'Meus dados financeiros ficam seguros?',
    answer:
      'Sim. Cada empresa possui seus dados isolados em uma arquitetura multi-organização, com acesso controlado apenas aos usuários autorizados e ao contador vinculado.',
  },
]
</script>

<template>
  <div class="min-h-screen bg-white text-slate-900 font-sans">
    <!-- NAVBAR -->
    <header class="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div class="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <!-- Logo -->
        <a
          href="#"
          class="rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
          aria-label="Lume - Início"
        >
          <LumeLogo size="md" />
        </a>

        <!-- Desktop Nav -->
        <nav
          aria-label="Navegação principal"
          class="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex"
        >
          <a href="#como-funciona" class="transition hover:text-emerald-600">Como funciona</a>
          <a href="#recursos" class="transition hover:text-emerald-600">Para Empresas</a>
          <a href="#contadores" class="transition hover:text-emerald-600">Para Contadores</a>
          <a href="#planos" class="transition hover:text-emerald-600">Planos</a>
        </nav>

        <!-- Actions -->
        <div class="hidden items-center gap-4 md:flex">
          <a
            href="#planos"
            class="text-sm font-medium text-slate-700 transition hover:text-emerald-600"
          >
            Entrar
          </a>
          <a
            href="#planos"
            class="inline-flex items-center justify-center rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
          >
            Criar conta grátis
          </a>
        </div>

        <!-- Mobile Menu Button -->
        <button
          type="button"
          @click="mobileMenuOpen = !mobileMenuOpen"
          class="inline-flex items-center justify-center rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
          :aria-expanded="mobileMenuOpen"
          aria-controls="mobile-menu"
          aria-label="Alternar menu de navegação"
        >
          <X v-if="mobileMenuOpen" class="h-5 w-5" aria-hidden="true" />
          <Menu v-else class="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <!-- Mobile Dropdown -->
      <nav
        v-if="mobileMenuOpen"
        id="mobile-menu"
        aria-label="Navegação mobile"
        class="border-t border-slate-200 bg-white px-4 py-4 md:hidden"
      >
        <div class="flex flex-col space-y-3 text-sm font-medium text-slate-700">
          <a @click="closeMobileMenu" href="#como-funciona" class="py-1 hover:text-emerald-600"
            >Como funciona</a
          >
          <a @click="closeMobileMenu" href="#recursos" class="py-1 hover:text-emerald-600"
            >Para Empresas</a
          >
          <a @click="closeMobileMenu" href="#contadores" class="py-1 hover:text-emerald-600"
            >Para Contadores</a
          >
          <a @click="closeMobileMenu" href="#planos" class="py-1 hover:text-emerald-600">Planos</a>
          <div class="flex flex-col gap-2 border-t border-slate-100 pt-3">
            <a
              @click="closeMobileMenu"
              href="#planos"
              class="rounded-lg border border-slate-300 py-2.5 text-center font-semibold text-slate-800"
            >
              Entrar
            </a>
            <a
              @click="closeMobileMenu"
              href="#planos"
              class="rounded-lg bg-emerald-600 py-2.5 text-center font-semibold text-white"
            >
              Criar conta grátis
            </a>
          </div>
        </div>
      </nav>
    </header>

    <main>
      <!-- HERO -->
      <section
        class="relative overflow-hidden bg-white pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-24 lg:pb-28"
      >
        <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div class="grid items-center gap-12 lg:grid-cols-12">
            <!-- Texto Hero -->
            <div class="lg:col-span-6">
              <div
                class="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700"
              >
                <span class="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true"></span>
                Pronto para a Reforma Tributária de 2027
              </div>

              <h1
                class="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:leading-[1.12]"
              >
                Saiba exatamente quanto sobra no seu caixa —
                <span class="text-emerald-600">sem se perder nos impostos.</span>
              </h1>

              <p class="mt-5 text-base leading-relaxed text-slate-600 sm:mt-6 sm:text-lg">
                O <strong>Lume</strong> une gestão financeira simples e inteligência fiscal para
                pequenas empresas. Acompanhe seu faturamento líquido, antecipe o impacto do
                <em>split payment</em> e envie tudo organizado para o seu contador.
              </p>

              <div class="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#planos"
                  class="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
                >
                  Testar simulador grátis
                  <ArrowRight class="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#contadores"
                  class="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  Sou contador
                </a>
              </div>

              <div
                class="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-500"
              >
                <span class="flex items-center gap-1.5">
                  <Check class="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  Sem cartão de crédito
                </span>
                <span class="flex items-center gap-1.5">
                  <Check class="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  Feito para MEI e Simples Nacional
                </span>
              </div>
            </div>

            <!-- Mockup Visual do Dashboard -->
            <div class="lg:col-span-6" aria-label="Exemplo visual do painel Lume">
              <div class="rounded-2xl border border-slate-200 bg-slate-50 p-4 shadow-sm sm:p-6">
                <!-- Topbar Mockup -->
                <div class="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p class="text-xs font-medium text-slate-500">Visão geral · Dezembro</p>
                    <p class="font-display text-sm font-bold text-slate-900">Café Central Ltda</p>
                  </div>
                  <span
                    class="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-700"
                  >
                    Regime: Simples Nacional
                  </span>
                </div>

                <!-- Cards principais -->
                <div class="grid gap-3 sm:grid-cols-2">
                  <div class="rounded-xl border border-slate-200 bg-white p-4">
                    <p class="text-xs font-medium text-slate-500">Faturamento bruto</p>
                    <p class="mt-1 font-display text-2xl font-bold tabular-nums text-slate-900">
                      R$ 28.450
                    </p>
                    <p
                      class="mt-1 inline-flex items-center gap-1 text-xs font-medium text-emerald-600"
                    >
                      <TrendingUp class="h-3.5 w-3.5" aria-hidden="true" /> +12% vs. mês anterior
                    </p>
                  </div>

                  <div class="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
                    <p class="text-xs font-medium text-emerald-800">
                      Líquido estimado (pós-impostos)
                    </p>
                    <p class="mt-1 font-display text-2xl font-bold tabular-nums text-emerald-700">
                      R$ 25.890
                    </p>
                    <p class="mt-1 text-xs text-emerald-700/80">Já descontando previsão de guias</p>
                  </div>
                </div>

                <!-- Termômetro MEI/Simples -->
                <div class="mt-3 rounded-xl border border-slate-200 bg-white p-4">
                  <div class="flex items-center justify-between text-xs font-medium">
                    <span class="text-slate-700">Termômetro de limite anual</span>
                    <span class="tabular-nums text-slate-900">74% utilizado</span>
                  </div>
                  <div
                    class="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-100"
                    role="progressbar"
                    aria-valuenow="74"
                    aria-valuemin="0"
                    aria-valuemax="100"
                    aria-label="Limite anual utilizado"
                  >
                    <div class="h-full w-[74%] rounded-full bg-emerald-500"></div>
                  </div>
                  <p class="mt-2 text-xs text-slate-500">
                    Ritmo saudável. Previsão dentro da faixa atual pelos próximos meses.
                  </p>
                </div>

                <!-- Alerta rápido -->
                <div
                  class="mt-3 flex items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3"
                >
                  <div class="flex items-center gap-2.5">
                    <AlertCircle class="h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
                    <p class="text-xs font-medium text-amber-900">
                      2 receitas sem nota vinculada aguardando revisão
                    </p>
                  </div>
                  <span class="shrink-0 text-xs font-semibold text-amber-700">Ver</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- DORES (Por que o Lume existe) -->
      <section id="como-funciona" class="border-t border-slate-100 bg-slate-50 py-16 sm:py-20">
        <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div class="mx-auto max-w-2xl text-center">
            <p class="text-xs font-semibold uppercase tracking-wider text-emerald-600">
              Clareza em primeiro lugar
            </p>
            <h2
              class="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl"
            >
              Em 2027, vender mais não garante dinheiro no bolso.
            </h2>
            <p class="mt-4 text-sm text-slate-600 sm:text-base">
              As novas regras tributárias trazem mudanças práticas no caixa. O Lume traduz tudo em
              telas simples.
            </p>
          </div>

          <div class="mt-10 grid gap-6 sm:mt-12 md:grid-cols-3">
            <article class="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <div
                class="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600"
              >
                <ShieldCheck class="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 class="mt-4 font-display text-lg font-bold text-slate-900">
                Novas regras, zero burocracia
              </h3>
              <p class="mt-2 text-sm leading-relaxed text-slate-600">
                Traduzimos CBS, IBS e as opções do Simples Nacional em português claro para você
                tomar decisões sem medo.
              </p>
            </article>

            <article class="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <div
                class="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600"
              >
                <Wallet class="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 class="mt-4 font-display text-lg font-bold text-slate-900">
                O impacto do Split Payment
              </h3>
              <p class="mt-2 text-sm leading-relaxed text-slate-600">
                Visualize o saldo real líquido que vai ficar disponível na conta antes de
                comprometer o dinheiro do mês.
              </p>
            </article>

            <article class="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <div
                class="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600"
              >
                <FileSpreadsheet class="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 class="mt-4 font-display text-lg font-bold text-slate-900">
                Fim da "caça ao comprovante"
              </h3>
              <p class="mt-2 text-sm leading-relaxed text-slate-600">
                Chega de mandar dezenas de PDFs e prints pelo WhatsApp no fechamento. Exporte tudo
                limpo em um clique.
              </p>
            </article>
          </div>
        </div>
      </section>

      <!-- RECURSOS / PILARES -->
      <section id="recursos" class="bg-white py-16 sm:py-20">
        <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div class="grid gap-10 lg:grid-cols-3 lg:gap-12">
            <div class="lg:col-span-1">
              <p class="text-xs font-semibold uppercase tracking-wider text-emerald-600">
                Para Empresas
              </p>
              <h2
                class="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
              >
                Três pilares para manter sua empresa no verde.
              </h2>
              <p class="mt-4 text-sm leading-relaxed text-slate-600">
                Sem menus infinitos ou termos contábeis difíceis. Apenas o que o pequeno empresário
                realmente usa toda semana.
              </p>
            </div>

            <div class="grid gap-6 sm:grid-cols-2 lg:col-span-2">
              <article class="rounded-xl border border-slate-200 p-6">
                <BarChart3 class="h-6 w-6 text-emerald-600" aria-hidden="true" />
                <h3 class="mt-4 font-display text-base font-bold text-slate-900">
                  Dashboard de Caixa Real
                </h3>
                <p class="mt-2 text-sm text-slate-600">
                  Lance entradas e saídas em segundos e acompanhe a diferença entre o valor vendido
                  e o saldo líquido estimado.
                </p>
              </article>

              <article class="rounded-xl border border-slate-200 p-6">
                <Calculator class="h-6 w-6 text-emerald-600" aria-hidden="true" />
                <h3 class="mt-4 font-display text-base font-bold text-slate-900">
                  Simulador DAS vs. Regular
                </h3>
                <p class="mt-2 text-sm text-slate-600">
                  Compare rapidamente qual opção tributária faz mais sentido para o perfil dos seus
                  clientes antes de cada janela.
                </p>
              </article>

              <article class="rounded-xl border border-slate-200 p-6 sm:col-span-2">
                <TrendingUp class="h-6 w-6 text-emerald-600" aria-hidden="true" />
                <h3 class="mt-4 font-display text-base font-bold text-slate-900">
                  Termômetro de Limite e Alertas
                </h3>
                <p class="mt-2 text-sm text-slate-600">
                  Barra de progresso visual avisando quando você se aproxima do teto do MEI/Simples
                  ou quando há divergências entre lançamentos e notas emitidas.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <!-- BLOCO EXCLUSIVO PARA CONTADORES -->
      <section id="contadores" class="py-8 sm:py-12">
        <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div
            class="overflow-hidden rounded-3xl bg-slate-900 px-6 py-10 text-white sm:px-12 sm:py-14 lg:py-16"
          >
            <div class="grid items-center gap-10 lg:grid-cols-12">
              <div class="lg:col-span-7">
                <div
                  class="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-400"
                >
                  <Building2 class="h-3.5 w-3.5" aria-hidden="true" />
                  Para Escritórios de Contabilidade
                </div>
                <h2 class="mt-4 font-display text-2xl font-bold tracking-tight sm:text-4xl">
                  Você é contador? Transforme o fechamento mensal dos seus clientes.
                </h2>
                <p class="mt-4 text-sm text-slate-300 sm:text-base">
                  Abandone a rotina de cobrar extratos e comprovantes um por um. Com o Lume, sua
                  carteira inteira fica organizada em um painel único, com planos fixos por volume
                  de CNPJs.
                </p>

                <ul class="mt-6 space-y-3 text-sm text-slate-200">
                  <li class="flex items-start gap-2.5">
                    <Check class="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                    <span
                      >Painel <strong>Multi-CNPJ</strong> com status semáforo (em dia, pendente ou
                      alerta).</span
                    >
                  </li>
                  <li class="flex items-start gap-2.5">
                    <Check class="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                    <span
                      >Exportação conciliada em CSV/PDF pronta para importação em um clique.</span
                    >
                  </li>
                  <li class="flex items-start gap-2.5">
                    <Check class="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                    <span
                      >Relatório comparativo tributário pronto para apresentar consultoria ao
                      cliente.</span
                    >
                  </li>
                </ul>

                <div class="mt-8">
                  <a
                    href="#planos"
                    class="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 sm:w-auto"
                  >
                    Ver planos para escritórios
                    <ArrowRight class="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <!-- Mini card semáforo contábil -->
              <div class="lg:col-span-5">
                <div class="rounded-2xl border border-slate-700 bg-slate-800/80 p-5">
                  <p class="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Carteira Multi-CNPJ (Exemplo)
                  </p>
                  <div class="space-y-3 text-sm">
                    <div
                      class="flex items-center justify-between gap-2 rounded-xl bg-slate-900/70 px-4 py-3"
                    >
                      <span class="font-medium truncate">Padaria Estrela</span>
                      <span
                        class="shrink-0 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-xs font-semibold text-emerald-400"
                      >
                        Conciliado
                      </span>
                    </div>
                    <div
                      class="flex items-center justify-between gap-2 rounded-xl bg-slate-900/70 px-4 py-3"
                    >
                      <span class="font-medium truncate">Clínica Sorrir</span>
                      <span
                        class="shrink-0 rounded-full bg-amber-500/20 px-2.5 py-0.5 text-xs font-semibold text-amber-300"
                      >
                        Falta 1 nota
                      </span>
                    </div>
                    <div
                      class="flex items-center justify-between gap-2 rounded-xl bg-slate-900/70 px-4 py-3"
                    >
                      <span class="font-medium truncate">Oficina TechCar</span>
                      <span
                        class="shrink-0 rounded-full bg-rose-500/20 px-2.5 py-0.5 text-xs font-semibold text-rose-300"
                      >
                        Perto do limite
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- PLANOS -->
      <section id="planos" class="bg-white py-16 sm:py-20">
        <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div class="mx-auto max-w-2xl text-center">
            <p class="text-xs font-semibold uppercase tracking-wider text-emerald-600">
              Planos transparentes
            </p>
            <h2
              class="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl"
            >
              Comece grátis e evolua no ritmo do seu negócio.
            </h2>
          </div>

          <div class="mt-10 grid gap-6 sm:mt-12 lg:grid-cols-3">
            <!-- Plano Grátis -->
            <article class="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
              <h3 class="font-display text-lg font-bold text-slate-900">Grátis</h3>
              <p class="mt-1 text-sm text-slate-500">Para simular e entender suas opções.</p>
              <p class="mt-5 font-display text-4xl font-extrabold tabular-nums text-slate-900">
                R$ 0<span class="text-sm font-medium text-slate-500">/mês</span>
              </p>
              <ul class="mt-6 flex-1 space-y-3 text-sm text-slate-600">
                <li class="flex items-center gap-2">
                  <Check class="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                  Simulador tributário 2027
                </li>
                <li class="flex items-center gap-2">
                  <Check class="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                  Termômetro MEI/Simples manual
                </li>
                <li class="flex items-center gap-2">
                  <Check class="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                  1 usuário
                </li>
              </ul>
              <a
                href="#"
                class="mt-8 block rounded-lg border border-slate-300 py-2.5 text-center text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
              >
                Começar grátis
              </a>
            </article>

            <!-- Plano Destaque -->
            <article
              class="relative flex flex-col rounded-2xl border-2 border-emerald-600 bg-white p-6 shadow-md sm:p-7"
            >
              <span
                class="absolute -top-3 left-6 rounded-full bg-emerald-600 px-3 py-0.5 text-xs font-semibold text-white"
              >
                Mais escolhido
              </span>
              <h3 class="font-display text-lg font-bold text-slate-900">Lume Empresa</h3>
              <p class="mt-1 text-sm text-slate-500">Gestão completa e clareza fiscal.</p>
              <p class="mt-5 font-display text-4xl font-extrabold tabular-nums text-slate-900">
                ~R$ 49<span class="text-sm font-medium text-slate-500">/mês</span>
              </p>
              <ul class="mt-6 flex-1 space-y-3 text-sm text-slate-700">
                <li class="flex items-center gap-2">
                  <Check class="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                  Fluxo de caixa líquido completo
                </li>
                <li class="flex items-center gap-2">
                  <Check class="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                  Alertas de limite e divergências
                </li>
                <li class="flex items-center gap-2">
                  <Check class="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                  Exportação em 1 clique ao contador
                </li>
                <li class="flex items-center gap-2">
                  <Check class="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                  Simulador DAS vs. Regular
                </li>
              </ul>
              <a
                href="#"
                class="mt-8 block rounded-lg bg-emerald-600 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-emerald-700"
              >
                Testar agora
              </a>
            </article>

            <!-- Plano Escritório -->
            <article
              class="flex flex-col rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-7"
            >
              <h3 class="font-display text-lg font-bold text-slate-900">Lume Escritório</h3>
              <p class="mt-1 text-sm text-slate-500">
                Para contabilidades gerenciarem sua carteira.
              </p>
              <p class="mt-5 font-display text-4xl font-extrabold tabular-nums text-slate-900">
                R$ 149<span class="text-sm font-medium text-slate-500">/mês*</span>
              </p>
              <p class="mt-1 text-xs text-slate-500">
                *A partir de 15 CNPJs ativos. Pacotes sob medida.
              </p>
              <ul class="mt-6 flex-1 space-y-3 text-sm text-slate-600">
                <li class="flex items-center gap-2">
                  <Check class="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                  Painel Multi-CNPJ com pacotes flexíveis
                </li>
                <li class="flex items-center gap-2">
                  <Check class="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                  Visão semáforo de alertas e pendências
                </li>
                <li class="flex items-center gap-2">
                  <Check class="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                  Relatórios conciliados em CSV/PDF
                </li>
                <li class="flex items-center gap-2">
                  <Check class="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                  Comparativo tributário para consultoria
                </li>
              </ul>
              <a
                href="#"
                class="mt-8 block rounded-lg border border-slate-300 bg-white py-2.5 text-center text-sm font-semibold text-slate-800 transition hover:bg-slate-100"
              >
                Falar sobre meu escritório
              </a>
            </article>
          </div>
        </div>
      </section>

      <!-- FAQ -->
      <section class="border-t border-slate-100 bg-slate-50 py-16 sm:py-20">
        <div class="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2
            class="text-center font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
          >
            Dúvidas frequentes
          </h2>

          <div class="mt-10 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
            <div v-for="(faq, index) in faqs" :key="faq.question" class="p-5 sm:p-6">
              <button
                type="button"
                @click="toggleFaq(index)"
                :aria-expanded="openFaq === index"
                :aria-controls="`faq-answer-${index}`"
                class="flex w-full items-center justify-between gap-4 text-left font-display text-sm font-semibold text-slate-900 sm:text-base"
              >
                <span>{{ faq.question }}</span>
                <ChevronDown
                  class="h-5 w-5 shrink-0 text-slate-400 transition-transform"
                  :class="{ 'rotate-180 text-emerald-600': openFaq === index }"
                  aria-hidden="true"
                />
              </button>
              <p
                v-show="openFaq === index"
                :id="`faq-answer-${index}`"
                class="mt-3 text-sm leading-relaxed text-slate-600"
              >
                {{ faq.answer }}
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>

    <!-- FOOTER -->
    <footer class="border-t border-slate-200 bg-white py-10">
      <div
        class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8"
      >
        <LumeLogo size="sm" />

        <div class="text-center text-xs text-slate-500">
          <p>
            © {{ new Date().getFullYear() }} Lume — Feito para a realidade do empreendedor
            brasileiro.
          </p>
          <p class="mt-1">
            Criado por <span class="font-semibold text-slate-700">Simba Sistemas</span>
          </p>
        </div>

        <nav aria-label="Links do rodapé" class="flex gap-5 text-xs font-medium text-slate-500">
          <a href="#como-funciona" class="hover:text-emerald-600">Como funciona</a>
          <a href="#contadores" class="hover:text-emerald-600">Contadores</a>
          <a href="#planos" class="hover:text-emerald-600">Planos</a>
          <RouterLink to="/politica-de-cookies" class="hover:text-emerald-600">
            Cookies
          </RouterLink>
        </nav>
      </div>
    </footer>
  </div>
</template>
