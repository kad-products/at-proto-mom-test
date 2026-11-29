import { route } from 'rwsdk/router';
import Pages__topics__entry from './entry';
import Pages__topics__home from './home';

export default {
	app: [route('/', [Pages__topics__home]), route('/:slug', [Pages__topics__entry])],
};
