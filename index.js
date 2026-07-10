async function apiCall() {
  const username = process.argv[2];
  if (!username) {
    console.log(`please provide a github username.usuage: node index.js <username>`);
    return;
  }
  const res = await fetch(`https://api.github.com/users/${username}/events`);
  console.log(res.status);
  if (res.status !== 200) {
    console.log(`could not find user ${username} (status ${res.status})`);
    return;
  }
  const data = await res.json();
  data.forEach(element => {
    switch (element.type) {
      case "PushEvent":
        console.log(`Pushed to ${element.repo.name}`);
        break;
      case "CreateEvent":
        console.log(`Created ${element.repo.name}`);
        break;
        default:
         console.log(`${element.type} on ${element.repo.name}`);
        
    }
      
  });
}
apiCall();
