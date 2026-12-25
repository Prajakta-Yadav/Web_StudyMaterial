fetch("db.json")
.then(response => response.json())
.then(student => {
    console.log(student);
});