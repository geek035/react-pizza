import { AppToggleButtonProps } from '../AppToggleButton';
import { StyledToggleGroup } from './toggle-group.styles';
import React, { ReactElement, ReactNode, cloneElement } from 'react';

export type AppToggleGroupProps = React.HTMLProps<HTMLUListElement> & {
	children: ReactNode;
	value: unknown;
	onChange: (e: React.MouseEvent<HTMLButtonElement>, value: unknown) => void;
};

const AppToggleGroup = ({ children, onChange, value, ...defaultProps }: AppToggleGroupProps) => {
	return (
		<StyledToggleGroup {...defaultProps}>
			{React.Children.map(children, (child) => {
				if (!React.isValidElement(child)) return child;

				const toggleButton = child as ReactElement<AppToggleButtonProps>;

				if (toggleButton.props.$disabled) return child;

				const childValue = toggleButton.props.value;
				const isActive = childValue === value;

				return cloneElement(toggleButton, {
					$active: isActive,
					onClick: (e) => onChange(e, value),
				});
			})}
		</StyledToggleGroup>
	);
};

export default AppToggleGroup;
