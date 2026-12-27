# Atelier · produção 3D

Base: ae308c309cfa7dfc06956bf136786756985d415c. Escopo isolado da vitrine e Glifo Studio. A rota privada /admin/atelier/ reutiliza autenticação e CSP do Worker, com registro separado atelier:production:v1 e If-Match. Nenhum binding, serviço pago ou mudança de namespace. Dados vazios no início.

## Referências e adoção

- [Spoolman](https://github.com/Donkie/Spoolman) (MIT): inventário por bobina, peso e custo; importação manual do JSON de /api/v1/spool. Formato ainda precisa de prova com instância real.
- [Manyfold](https://github.com/manyfold3d/manyfold) (AGPL-3.0): catálogo nativo de metadados, formato, origem e licença; sem código copiado, armazenamento de STL/3MF ou visualizador 3D.
- [3DMRP](https://github.com/MKloberg/3dmrp): referência funcional de fila, orçamento e baixa de consumo. Licença não confirmada, nenhum código copiado.
- [HA Bambu Lab](https://github.com/greghesp/ha-bambulab) (MIT): registro manual de estado A1; telemetria MQTT/HA requer ponte local autenticada, não implementada. Não publicar IP, token ou comandos de máquina.
- [Graphite](https://github.com/GraphiteEditor/Graphite) (Apache-2.0): matriz retangular SVG paramétrica nativa, não o motor Graphite. Nenhum código externo copiado.

## Limites e crivo

Uma bobina por pedido nesta primeira versão; consumo total registrado manualmente. Potência e tarifa são fornecidas pelo operador; energia estimada, não medida. Receita acordada não equivale a pagamento recebido. Exportação JSON sem restauração neste incremento. Nenhum dado real predefinido. A interface mantém a paleta do DESIGN.md, Almendra, assinatura oficial e separação de funções. Não há preview renderizado, teste autenticado ou publicação comprovados. Testes unitários: node --test tests/atelier-unit.test.mjs. Rodar também npm run check, npm run build, testes admin isolados e inspecionar desktop/mobile antes de integrar. A baixa é calculada no servidor, de modo atômico com o registro do pedido, e usa concorrência otimista. O cliente apresenta estimativas. Os testes unitários foram incluídos no comando test:admin existente. Testar conflito, origem, sessão, estoque e importação. Pendências: multi-material/AMS, consumo real de energia, arquivos e preview 3D, importações adicionais, restauração, integração real Bambu, revisão visual independente.

## Incremento 2 · integração do fluxo

Até quatro bobinas por pedido, estimativas calculadas pela mesma função no Worker e navegador, saldo livre descontando reservas, baixa transacional por bobina, vínculo a projeto existente e atalhos bidirecionais entre acervo/estoque/pedidos. Pedidos concluídos são imutáveis por edição em lote. Estado manual da máquina permanece explicitamente manual. Importador Spoolman usa campos do contrato real, ignora arquivados/duplicados e registros sem custo/peso suficiente; exige confirmação de moeda. O leitor de códigos foi adaptado de [spoolCode.ts](https://github.com/Donkie/Spoolman/blob/5b37e5edb0012fde08106625afcf055aaabdede4/client_v2/src/lib/utils/spoolCode.ts), licença MIT preservada em THIRD_PARTY_SPOOLMAN.txt. Nenhum código AGPL copiado. CSS alinha a composição ao painel mesa.css, usa Manrope, Almendra, papel e instrumento oficial. Sem alegação de screenshot ou testes já executados. O limite anterior de uma bobina foi substituído por quatro; links de arquivos e telemetria permanecem pendentes.

## Incremento 3 · inspeção de modelos

Leitor STL ASCII/binário e prévia wireframe local com rotação e medidas de caixa envolvente. Limite 32 MiB e 160 mil faces; exibição amostra no máximo 9 mil faces. Nenhum STL é enviado ao Worker ou guardado no navegador; metadados de inspeção podem ser salvos no mesmo catálogo e usados para abrir pedido. STL não declara unidade física: dimensões são unidades do arquivo. Não é verificador de malha, fatiador ou visualizador 3MF. Implementação independente, sem copiar Manyfold AGPL. Testes de geometria incluídos.

## Incremento 4 · bancada e instrumentos

Biblioteca de modelos relegada a referências secundárias por pedido do autor; sem novos formatos ou armazenamento. Ponte de leitura via Home Assistant, chave de 256 bits exibida somente no pareamento, digest armazenado, revogação, limite de envio e estado obsoleto após 3 min. Configuração local necessária: instalar/usar HA e ha-bambulab, configurar entidades reais e executar scripts/atelier-ha-bridge.py com variáveis de ambiente HA_URL, HA_TOKEN, GLIFO_URL, GLIFO_BRIDGE_TOKEN, HA_ENTITIES_JSON. Exemplo de estrutura: {"status":"sensor.<entidade_real>","progress":"sensor.<entidade_real>","remainingMinutes":"sensor.<entidade_real>","nozzle":"sensor.<entidade_real>","bed":"sensor.<entidade_real>","ams":[{"slot":1,"material":"sensor.<entidade_real>","color":"sensor.<entidade_real>","remaining":"sensor.<entidade_real>"}]}. Confirmar unidades em HA (minutos, °C, %). Nenhum segredo no Git, nenhum comando remoto, nenhuma baixa automática baseada em telemetria. O script consulta somente sensores configurados e envia a cada 60s; não está executando nesta sessão. Matriz de placa/disco/etiqueta exporta SVG e gera estudo nativo com nós editáveis, vínculo ao projeto e acesso direto ao Studio. Furo no Studio é marca visual, não operação booleana. Não incorpora o motor Graphite. Teste integrado de rota, pareamento, revogação, leitura, matriz, e duas larguras adicionado ao CI; validação visual e máquina física ainda pendentes.

Ajuste de continuidade: atalhos de projeto abrem pedidos filtrados; pranchas chegam diretamente à ferramenta Pranchetas. O script recusa redirecionamento HTTP para não encaminhar cabeçalhos de autenticação a outro endereço.

## Fechamento do escopo

Visão geral usa a mesma telemetria da bancada; posições AMS têm representação vetorial com cor reportada e progresso quando disponível. Edição de bobinas preserva localização/lote e material importado; validação de reserva, exportação CSV de custos e descarte do token da janela ao fechar. Teste integrado inclui consumo de duas bobinas e rejeição de revisão antiga. Escopo da biblioteca permanece secundário. A verificação física e a instalação da ponte não foram realizadas.

Correção de empacotamento após falha de abertura no CI: runtime do Atelier passa pelo mesmo esbuild/IIFE do Studio e é entregue sob CSP nonce, sem serialização de funções transformadas pelo Wrangler. Rota de entrada de telemetria incluída explicitamente em run_worker_first. Teste registra diagnóstico real de página e erros de script.

## Refinamento editorial pós-merge

CSS e marcação de navegação apenas; domínio, APIs, armazenamento e runtime preservados. Abertura com a fotografia oficial carta.webp da mesa Glifo, tipografia Almendra e Manrope, ícones lineares de navegação, composição assimétrica, bancada AMS em quadrantes, cores de trilhas discretas, custos em colunas responsivas, matriz em papel quadriculado e tratamentos de foco. Capturas automatizadas adicionais para comparar as seções em desktop e celular. Sem alegar revisão visual humana antes de inspecionar a prova.

Segunda rodada visual: ritmo real dos pedidos por etapa, leitura de bobinas com saldo livre e reservado, indicadores de custo de pedidos concluídos, painel de telemetria com números destacados e matriz ampliada. Nenhuma alteração nas APIs, persistência ou cálculos do domínio. Fotografia da mesa oficial de ateliê. Revisão local de sintaxe concluída; novo CI necessário.

## Calculadora e conferência · 26 de dezembro de 2026

A calculadora trabalha por lote. O peso informado em cada uma das quatro posições já inclui suportes e purga. Sem estoque, a simulação usa o preço do kg. Para salvar, cadastre uma bobina. O orçamento não afeta o saldo. A fila reserva o peso e a conclusão baixa o consumo confirmado.

O orçamento registra custos por grama, potência, tarifa, duração e opções no próprio pedido. Esses valores continuam válidos após edições das bobinas. A opção **Usar como base** atualiza os preços das bobinas na nova proposta. Pedidos antigos sem composição detalhada conservam o cálculo anterior até nova edição. O preço combinado fica fixado ao editar e pode ser liberado para recalcular.

A reserva percentual incide em material, energia e desgaste previstos. A conclusão substitui a previsão de material pelo consumo real e remove a reserva. A duração continua estimada. O acréscimo de lucro incide sobre a produção com reserva, adicionais e trabalho. A pintura é repassada sem acréscimo. A sugestão soma pintura e taxa fixa e divide pelo percentual líquido do canal. A margem usa o preço de venda como denominador.

A proposta copiada ou impressa omite notas, custos e margem. Para PDF, use o destino do navegador. O recebimento é uma conferência manual separada para pedidos concluídos. Não modifica o pedido encerrado nem o saldo de material. Em branco, o pagamento permanece sem conferência. Exportar CSV inclui o total informado e o saldo de cada pedido conferido.

Mantidos os limites de tamanho do registro e quantidade de pedidos. O detalhamento ocupa espaço adicional. Nenhum pareamento, concessão de acesso, alteração de dados existentes ou serviço de cobrança é necessário.
