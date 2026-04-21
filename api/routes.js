const express = require('express');
const City = require('../models/city');
const router = express.Router();

router.get('/cities', async (req, res) => {
    try {
        const cities = await City.find();
        res.json(cities);
    } catch (error) {
        res.status(500).json({ success: false, message: 'Hata!' });
    }
});

router.post('/city/save', async (req, res) => {
    try {
        const newCity = new City(req.body);
        await newCity.save();
        res.json({ success: true, message: 'Şehir kaydedildi!' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Kaydetme hatası!' });
    }
});

router.delete('/city/delete/:id', async (req, res) => {
    try {
        await City.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: 'Şehir silindi!' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Silme hatası!' });
    }
});

module.exports = router;