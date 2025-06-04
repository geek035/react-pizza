import { StyledToggleButton, StyledToggleButtonProps } from './AppToggleButton.styled';

import { PicklistItem } from '@api/picklist';

export type AppToggleButtonProps<T = PicklistItem> = React.ButtonHTMLAttributes<HTMLButtonElement> &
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
