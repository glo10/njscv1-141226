import { exec } from 'node:child_process'
const command = 'openssl req -x509 -newkey rsa:2048 -keyout config/demo.pem -out config/demo.crt -days 5 -nodes -subj "/CN=localhost"';

exec(command, (error, stdout, stderr) => {
  if (error) {
    console.error(`Erreur : ${error.message}`);
    return;
  }
  console.log('stdout', stdout, 'stderr', stderr)
  console.log('Certificat et clé générés avec succès !');
});