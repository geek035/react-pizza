import { StyledToggleButton, StyledToggleButtonProps } from './AppToggleButton.styled';

import { Picklist } from '@api/models';

export type AppToggleButtonProps<T = Picklist> = React.ButtonHTMLAttributes<HTMLButtonElement> &
	StyledToggleButtonProps & {
		item: T;
	};

export const AppToggleButton = ({
	children,
	item,
	$disabled,
	...defaultProps
}: AppToggleButtonProps) => {
	return (
		<StyledToggleButton disabled={$disabled} $disabled={$disabled} {...defaultProps}>
			{children}
		</StyledToggleButton>
	);
};
