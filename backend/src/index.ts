import 'tsconfig-paths/register';

import { createApp } from '@/app';

const PORT = 3000;

createApp()
	.listen(PORT, () => {
		console.log(`Сервер запущен на http://localhost:${PORT}`);
	})
	.on('error', (err) => {
		console.error('Ошибка запуска сервера: ', err);
	});
