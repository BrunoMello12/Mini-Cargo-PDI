# Mini Cargo PDI

Projeto separado do app corporativo, criado como estudo de React Native com base no contexto do cargo mobile.

## Escopo da demo

- Login de demonstracao
- Dashboard com indicadores mockados
- Lista de viagens
- Tela de detalhe da viagem com timeline
- Checklist interativo de saida
- Tela final resumindo o objetivo do PDI

## Stack

- React Native CLI
- TypeScript
- Dados locais mockados
- Sem dependencias extras de navegacao para manter o projeto simples e facil de explicar

## Como rodar

```bash
npm install
npm start
npm run android
```

## Como gerar APK

APK debug:

```bash
npm run android:debug-apk
```

Saida esperada:

`android/app/build/outputs/apk/debug/app-debug.apk`

APK release para demonstracao interna:

```bash
npm run android:release-apk
```

Saida esperada:

`android/app/build/outputs/apk/release/app-release.apk`

## Roteiro rapido para apresentar

1. Mostrar a tela inicial e explicar que o projeto e um recorte de estudo inspirado no dominio do cargo mobile.
2. Entrar na demonstracao e navegar pelo dashboard.
3. Abrir a aba de viagens e mostrar a timeline operacional.
4. Abrir o checklist para demonstrar estado, interacao e atualizacao visual.
5. Fechar na aba PDI explicando as tecnologias praticadas.
