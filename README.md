# StreamShield (MVP 0.1.0)

Extensão experimental para Chrome/Edge (Manifest V3). **Não há garantia de bloqueio de anúncios em vídeo da Twitch ou do YouTube.** Esta versão testa a infraestrutura de proteção e um conjunto pequeno de regras estáticas, sem coleta de dados, assinatura ou servidores.

## Instalação local
1. Baixe o repositório em **Code → Download ZIP** e extraia os arquivos.
2. Acesse `chrome://extensions` no Chrome.
3. Ative **Modo do desenvolvedor**.
4. Clique em **Carregar sem compactação** e selecione a pasta extraída (onde está `manifest.json`).
5. Abra a extensão, ative a proteção e teste os sites.

## O que funciona nesta versão
- Interface básica (popup) com proteção geral e ativação por site.
- Bloqueio de requisições a quatro domínios publicitários conhecidos, via declarativeNetRequest.
- Preferências salvas localmente.

## Limitações conhecidas
- O bloqueio de publicidade inserida no próprio fluxo de vídeo **não foi implementado**.
- O catálogo de filtros ainda é pequeno; alguns anúncios continuarão aparecendo.
- Não há contagem de anúncios bloqueados, telemetria, sincronização ou planos premium.
- Necessário revisar o comportamento de permissões, política da Chrome Web Store e termos das plataformas antes da distribuição.

## Próximos testes
1. Confirmar que o popup abre sem erros.
2. Confirmar comportamento do botão geral e dos controles por plataforma.
3. Verificar no DevTools quais requisições são realmente filtradas e se há falsos positivos.
4. Testar Twitch e YouTube em várias sessões com logs e critérios objetivos.

Projeto experimental independente, não afiliado à Twitch, ao YouTube ou ao Google.
