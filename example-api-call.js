
// Using the readily available fetch method:
// (copied from https://jsonplaceholder.typicode.com/)
fetch('https://jsonplaceholder.typicode.com/todos/1')
      .then(response => response.json())
      .then(json => console.log(json));

// Using the axios library instead:
axios.get('https://jsonplaceholder.typicode.com/todos/1')
    .then((response) => console.log(response.data));
