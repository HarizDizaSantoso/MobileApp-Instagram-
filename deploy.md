SERVER

1. tambahkan introspection true pada index.js new ApolloServer options
2. tambahkan process.env.PORT pada port yg akan di listen
3. siapkan file .env yang akan diletakkan di pm2 config file
4. deploy seperti di phase 2
5. cloudflare -> tambahin domain
6. jika sudah dideploy namun sandbox tidak muncul, bisa ke: https://studio.apollographql.com/sandbox/explorer

CLIENT
! pastikan ganti config/apollo -> ngrok -> link server yang sudah dideploy
Step untuk publish Project Expo:

1. Create account expo terlebih dahulu disini https://expo.dev/signup
2. Install `npm install --global eas-cli` jika belum
3. Login eas kalian dengan account expo yang telah dibuat dengan command `eas login`
4. Di dalam project kalian, ketik `eas update` untuk publish project kalian. untuk branch dan commit bisa disesuaikan ya. nanti akan tergenerate link, yang dimana akan mengarah ke dashboard expo kalian. dan link publish setiap platform itu lah yang dikumpulkan ya.
5. Kalau mau update code tinggal `eas update` lagi ya

Reference: https://docs.expo.dev/eas-update/getting-started/

start expo with tunnel (tanpa harus connect ke wifi yang sama)
npx expo start --tunnel
