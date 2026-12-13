const sortStrings = require('./modules/sortStrings');
const loadData = require('./modules/loadData');
const fileSystem = require('./files');

async function main() {
  console.log(`Режим работы: ${process.env.MODE || 'не задан'}`);

  const usersState = loadData();
  console.log('Загрузка пользователей началась:', usersState.isLoading);

  const result = await usersState.promise;
  if (result.error) {
    console.error('Не удалось загрузить пользователей:', result.error.message);
    process.exitCode = 1;
    return;
  }

  const sortedNames = sortStrings(result.data.map(user => user.name));
  const usersByName = new Map(result.data.map(user => [user.name, user]));
  const sortedUsers = sortedNames.map(name => usersByName.get(name));

  const names = sortedUsers.map(user => user.name).join('\n');
  const emails = sortedUsers.map(user => user.email).join('\n');

  await fileSystem.createFolderAsync('users');
  await fileSystem.writeFileAsync('users/names.txt', names);
  await fileSystem.writeFileAsync('users/emails.txt', emails);

  console.log(`Загружено пользователей: ${result.data.length}`);
  console.log('Созданы файлы users/names.txt и users/emails.txt');
}
main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
