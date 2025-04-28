import { AppButtonProps } from '../AppButton';
import { ButtonVariants } from '../button-variants.style';
import StyledCounter from './counter.styles';

const Counter = ({ $variant, $counter }: AppButtonProps) => {
	return !!$counter ? (
		<StyledCounter $counter={$counter} $variant={$variant}>
			{$counter}
		</StyledCounter>
	) : null;
};

export default Counter;
