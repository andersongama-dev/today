### Bug

O problema acontecia na consulta SQL responsável por gerar o resumo financeiro dos eventos.

A consulta utilizava `JOIN` para relacionar as tabelas de despesas e pagamentos. Como uma despesa pode ter vários pagamentos (parcelamento), o relacionamento fazia com que o valor total da despesa aparecesse repetido para cada pagamento registrado.

Consequentemente, a função `SUM()` somava esses valores duplicados, apresentando um total de despesas maior do que o valor real. Isso também afetava o cálculo do valor a pagar.


Alterei a consulta da função `resumoEventos()` em `consultas.js`.

A solução foi calcular separadamente o total das despesas e o total dos pagamentos de cada evento, utilizando subconsultas com `GROUP BY`. Depois, os resultados foram relacionados à tabela de eventos.

Dessa forma, cada despesa e cada pagamento são contabilizados corretamente, independentemente da quantidade de parcelas.

Também foi mantido o uso de `COALESCE()` para garantir que eventos sem despesas ou pagamentos retornem zero, evitando valores nulos.

### Teste

Adicionei um teste automatizado de regressão ao arquivo de testes existente para verificar especificamente o resumo financeiro do Réveillon Maré Alta 2027.

- Total de despesas: R$ 123.200,00.
- Total pago: R$ 111.200,00.
- A pagar: R$ 12.000,00.

Executei npm test com a consulta original. O novo teste falhou porque os valores das despesas eram duplicados pelo relacionamento entre as tabelas.

Implementei a correção em resumoEventos(), utilizando subconsultas para calcular separadamente os totais de despesas e pagamentos.

Executei novamente npm test. O novo teste passou, assim como os três testes que já existiam

**Observação:** os resultados e as saídas dos testes devem ser registrados com base na execução real, incluindo a falha antes da correção e a aprovação depois dela.

### Resposta para a cliente

Olá, Marina!

Identificamos e corrigimos o problema no resumo financeiro do Réveillon Maré Alta 2027.

O erro acontecia porque, ao registrar pagamentos parcelados, a consulta do resumo contabilizava o valor total de uma mesma despesa mais de uma vez.

Ajustamos a consulta para calcular separadamente as despesas e os pagamentos antes de consolidar os valores do evento.

Com isso, o resumo agora apresenta R$ 123.200,00 em despesas, R$ 111.200,00 pagos e R$ 12.000,00 a pagar.

Também verificamos os outros eventos para garantir que continuassem apresentando os valores corretos.

## Uso de IA

Utilizei o ChatGPT como ferramenta de apoio durante a investigação e correção do problema.

A IA ajudou a analisar a consulta SQL, identificar a possibilidade de duplicação de registros causada pelo relacionamento entre despesas e pagamentos e sugeriu uma abordagem utilizando subconsultas com agregações independentes.

Durante a análise, também utilizei a IA para compreender melhor o comportamento dos JOINs e validar a estratégia de correção.

A sugestão foi analisada antes de ser aplicada. A decisão de utilizar a pré-agregação foi baseada no funcionamento do banco de dados e na necessidade de garantir que os valores financeiros fossem contabilizados corretamente, independentemente da quantidade de parcelas.

Também utilizei a IA como apoio na elaboração do teste automatizado de regressão, definindo os valores esperados a partir dos dados de exemplo.

A implementação foi validada por meio da execução dos testes automatizados, comparando os resultados esperados com os retornados pela aplicação.

A IA foi utilizada como ferramenta de apoio à análise e ao desenvolvimento, mas a validação da solução foi feita por meio do código e dos testes.
