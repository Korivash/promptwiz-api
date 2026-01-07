require('dotenv').config();
const app = require('./app');
const port = process.env.PORT || 3000;

// Error handling middleware (to be implemented later)
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Something broke!');
  });

app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
  });