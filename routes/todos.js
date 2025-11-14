 const express = require('express');
 const mongoose = require('mongoose');
 const Todo = require('../models/Todo');

const router = express.Router();

// 할일 생성
router.post('/', async (req, res) => {
	try {
		const { content } = req.body || {};

		if (typeof content !== 'string' || content.trim().length === 0) {
			return res.status(400).json({ message: 'content는 비어 있을 수 없습니다.' });
		}

		const todo = await Todo.create({ content: content.trim() });
		return res.status(201).json(todo);
	} catch (err) {
		return res.status(500).json({ message: '서버 오류', error: err.message });
	}ㄹ
});
 
 // 할일 목록 조회
 router.get('/', async (req, res) => {
 	try {
 		const todos = await Todo.find().sort({ createdAt: -1 });
 		return res.json(todos);
 	} catch (err) {
 		return res.status(500).json({ message: '서버 오류', error: err.message });
 	}
 });
 
 // 할일 수정
 router.patch('/:id', async (req, res) => {
 	try {
 		const { id } = req.params;
 		if (!mongoose.Types.ObjectId.isValid(id)) {
 			return res.status(400).json({ message: '잘못된 ID 형식입니다.' });
 		}
 
 		const updates = {};
 		if (typeof req.body?.content === 'string') {
 			const trimmed = req.body.content.trim();
 			if (trimmed.length === 0) {
 				return res.status(400).json({ message: 'content는 비어 있을 수 없습니다.' });
 			}
 			updates.content = trimmed;
 		}
 
 		// 업데이트할 필드가 없는 경우
 		if (Object.keys(updates).length === 0) {
 			return res.status(400).json({ message: '업데이트할 내용이 없습니다.' });
 		}
 
 		const updated = await Todo.findByIdAndUpdate(id, updates, {
 			new: true,
 			runValidators: true,
 		});
 
 		if (!updated) {
 			return res.status(404).json({ message: '해당 할일을 찾을 수 없습니다.' });
 		}
 
 		return res.json(updated);
 	} catch (err) {
 		return res.status(500).json({ message: '서버 오류', error: err.message });
 	}
 });
 
 // 할일 삭제
 router.delete('/:id', async (req, res) => {
 	try {
 		const { id } = req.params;
 		if (!mongoose.Types.ObjectId.isValid(id)) {
 			return res.status(400).json({ message: '잘못된 ID 형식입니다.' });
 		}
 
 		const deleted = await Todo.findByIdAndDelete(id);
 		if (!deleted) {
 			return res.status(404).json({ message: '해당 할일을 찾을 수 없습니다.' });
 		}
 
 		return res.status(204).send();
 	} catch (err) {
 		return res.status(500).json({ message: '서버 오류', error: err.message });
 	}
 });

module.exports = router;


