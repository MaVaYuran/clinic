const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');
require('dotenv').config();

const PORT = process.env.PORT || 3000;
const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(cors({ origin: 'http://localhost:5173', credentials: true }));

const userRouter = require('./routes/UserRouter');
app.use('/users', userRouter);
const appealRouter = require('./routes/AppealRouter');
app.use('/appeals', appealRouter);

mongoose
  .connect(
    'mongodb+srv://mariayuran_db_user:clinic1project@cluster0.btqi883.mongodb.net/appeals?appName=Cluster0',
  )
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server started on port ${PORT}`);
    });
  });
