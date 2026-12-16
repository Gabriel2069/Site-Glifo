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
