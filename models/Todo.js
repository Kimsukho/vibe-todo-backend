const mongoose = require('mongoose');

const todoSchema = new mongoose.Schema(
	{
		content: {
			type: String,
			required: true,
			trim: true,
		},
		createdAt: {
			type: Date,
			default: Date.now,
			immutable: true,
		},
	},
	{
		timestamps: false,
		versionKey: false,
	}
);

module.exports = mongoose.model('Todo', todoSchema);


