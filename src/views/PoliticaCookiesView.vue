<script setup>
import LumeLogo from '@/components/LumeLogo.vue'
import { ArrowLeft } from 'lucide-vue-next'
</script>

<template>
  <div class="min-h-screen bg-white text-slate-900 font-sans">
    <!-- NAVBAR SIMPLES -->
    <header class="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div class="mx-auto flex max-w-4xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <RouterLink to="/" aria-label="Lume - Voltar para o início">
          <LumeLogo size="sm" />
        </RouterLink>
        <RouterLink
          to="/"
          class="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition hover:text-emerald-600"
        >
          <ArrowLeft class="h-4 w-4" aria-hidden="true" />
          Voltar ao início
        </RouterLink>
      </div>
    </header>

    <!-- CONTEÚDO -->
    <main class="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div class="border-b border-slate-200 pb-8">
        <p class="text-xs font-semibold uppercase tracking-wider text-emerald-600">
          Privacidade e Transparência
        </p>
        <h1
          class="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
        >
          Política de Cookies
        </h1>
        <p class="mt-3 text-sm text-slate-500">
          Última atualização: Dezembro de 2026 · <strong>Lume</strong> (Simba Sistemas)
        </p>
      </div>

      <div class="mt-8 space-y-8 text-sm leading-relaxed text-slate-600 sm:text-base">
        <section>
          <h2 class="font-display text-xl font-bold text-slate-900">1. O que são cookies?</h2>
          <p class="mt-3">
            Cookies são pequenos arquivos de texto armazenados no seu navegador (computador ou
            celular) quando você visita um site ou utiliza uma plataforma online. Eles ajudam o
            sistema a funcionar corretamente, lembrar suas preferências e melhorar sua experiência
            de navegação.
          </p>
        </section>

        <section>
          <h2 class="font-display text-xl font-bold text-slate-900">
            2. Quais tipos de cookies o Lume utiliza?
          </h2>
          <div class="mt-4 space-y-4">
            <div class="rounded-xl border border-slate-200 bg-slate-50 p-5">
              <h3 class="font-display text-base font-bold text-slate-900">
                Cookies Essenciais (Necessários)
              </h3>
              <p class="mt-1 text-sm text-slate-600">
                Indispensáveis para o funcionamento básico da plataforma, como autenticação de
                login, segurança da sessão, proteção contra fraudes e manutenção do estado de
                navegação. Não podem ser desativados.
              </p>
            </div>

            <div class="rounded-xl border border-slate-200 bg-slate-50 p-5">
              <h3 class="font-display text-base font-bold text-slate-900">
                Cookies de Preferências
              </h3>
              <p class="mt-1 text-sm text-slate-600">
                Permitem lembrar escolhas feitas por você, como o último CNPJ selecionado no painel,
                preferências de exibição e consentimento de cookies.
              </p>
            </div>

            <div class="rounded-xl border border-slate-200 bg-slate-50 p-5">
              <h3 class="font-display text-base font-bold text-slate-900">
                Cookies de Desempenho e Análise
              </h3>
              <p class="mt-1 text-sm text-slate-600">
                Ajudam a entender como os visitantes interagem com as páginas (por exemplo, quais
                recursos são mais acessados), permitindo melhorar continuamente o desempenho e a
                usabilidade do Lume. Sempre que aplicável, os dados são analisados de forma
                agregada.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2 class="font-display text-xl font-bold text-slate-900">
            3. Como gerenciar ou desativar os cookies?
          </h2>
          <p class="mt-3">
            Você pode alterar suas permissões ou bloquear cookies a qualquer momento diretamente nas
            configurações do seu navegador (Google Chrome, Mozilla Firefox, Safari ou Microsoft
            Edge). Lembre-se de que desativar os cookies essenciais pode impedir o funcionamento
            correto de recursos como login e acesso ao painel financeiro.
          </p>
        </section>

        <section>
          <h2 class="font-display text-xl font-bold text-slate-900">
            4. Base legal e atualizações
          </h2>
          <p class="mt-3">
            Esta política segue as diretrizes da Lei Geral de Proteção de Dados (LGPD — Lei nº
            13.709/2018). Podemos atualizar este documento periodicamente para refletir mudanças
            técnicas, operacionais ou legais. A data de revisão estará sempre visível no topo desta
            página.
          </p>
        </section>

        <section>
          <h2 class="font-display text-xl font-bold text-slate-900">5. Contato</h2>
          <p class="mt-3">
            Em caso de dúvidas sobre esta Política de Cookies ou sobre o tratamento de dados no
            Lume, entre em contato com a <strong>Simba Sistemas</strong> através do canal de suporte
            oficial da plataforma.
          </p>
        </section>
      </div>
    </main>

    <!-- FOOTER -->
    <footer class="border-t border-slate-200 bg-white py-8">
      <div class="mx-auto max-w-4xl px-4 text-center text-xs text-slate-500 sm:px-6 lg:px-8">
        <p>© {{ new Date().getFullYear() }} Lume — Criado por Simba Sistemas.</p>
      </div>
    </footer>
  </div>
</template>
