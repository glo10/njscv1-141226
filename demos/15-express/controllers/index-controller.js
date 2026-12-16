function welcome (req, res, next) {
  res.render("index", 
    { title: "Express", user: { firstname :  "Alice" , lastname: 'Bob'} }
  );
}

function login (req, res, next) {
  res.json({ message: 'En cours', success: true});
}

module.exports = {
    welcome,
    login
}