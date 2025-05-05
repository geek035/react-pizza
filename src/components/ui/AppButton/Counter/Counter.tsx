import { AppButtonProps } from '../AppButton';
import StyledCounter from './Counter.styled';

export const Counter = ({ $variant, $counter }: AppButtonProps) => {
	return !!$counter ? (
		<StyledCounter $counter={$counter} $variant={$variant}>
			{$counter}
		</StyledCounter>
	) : null;
};
