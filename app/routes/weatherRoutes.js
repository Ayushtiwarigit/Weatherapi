import express from 'express';
import { getWeatherByQuery }  from '../controllers/weatherController.js';

const router = express.Router();

router.get('/', getWeatherByQuery);

export default router;
