import { route } from 'rwsdk/router';
import Pages__journey__entry from './entry';
import Pages__journey__home from './home';

export default {
	app: [route('/', [Pages__journey__home]), route('/*', [Pages__journey__entry])],
};
