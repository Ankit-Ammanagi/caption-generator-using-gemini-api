const dotenv = require('dotenv');
dotenv.config();
const connectToDb = require('./src/db/db');
connectToDb()

const app = require('./src/app');

const port = process.env.PORT || 4000

app.listen(port, () => {
    console.log(`server is running at port ${port}`)
})