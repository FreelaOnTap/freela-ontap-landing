import { InternalLink, LegalList, LegalPage, LegalSection, LegalText } from '../components/LegalDocument.tsx'
import { SUPPORT_EMAIL, mailtoLink } from '../config.ts'

export function ExcluirConta() {
  return (
    <LegalPage title="Excluir conta e dados" updatedAt="1º de janeiro de 2027">
      <LegalSection title="Como pedir a exclusão">
        <LegalText>
          Vale para os apps Freela onTap e Freela onTap Empresas. Você não precisa ter o app instalado.
        </LegalText>
        <ol className="mt-2 flex list-decimal flex-col gap-1.5 pl-6">
          <li>
            Escreva para {SUPPORT_EMAIL} a partir do e-mail da sua conta, com o assunto “Excluir minha conta”.
          </li>
          <li>Diga qual app você usa: Freela onTap, Freela onTap Empresas ou os dois.</li>
          <li>Responderemos por e-mail. Podemos pedir uma confirmação de que a conta é sua.</li>
        </ol>
        <div className="scope-business mt-5">
          <a href={mailtoLink('Excluir minha conta')} className="btn-primary">
            Pedir exclusão por e-mail
          </a>
        </div>
      </LegalSection>

      <LegalSection title="O que é excluído e o que pode ser mantido">
        <LegalList>
          <li>Eliminamos ou anonimizamos os dados da sua conta e do seu perfil que não precisarmos manter.</li>
          <li>
            Podemos manter o histórico necessário, como candidaturas, conversas, avaliações, denúncias e arquivos já
            enviados, pelo tempo preciso para prevenir fraudes e abusos, cumprir obrigações legais e exercer direitos em
            processos (art. 16 da LGPD).
          </li>
          <li>Se mantivermos algum dado, explicamos o motivo na resposta.</li>
        </LegalList>
      </LegalSection>

      <LegalSection title="Só desativar a conta">
        <LegalText>
          No app, em Configurações, toque em Desativar conta. Suas sessões são encerradas, as notificações param e os
          Estabelecimentos perdem o acesso aos seus dados restritos. Desativar não apaga os dados: para isso, faça o
          pedido acima.
        </LegalText>
        <LegalText>
          Os detalhes estão na <InternalLink to="/privacidade">Política de Privacidade</InternalLink>.
        </LegalText>
      </LegalSection>
    </LegalPage>
  )
}
