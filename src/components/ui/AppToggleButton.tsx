import styled, { css } from 'styled-components';

type AppToggleButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
	$active: boolean;
};

const ToggleButton = styled.button<AppToggleButtonProps>`
	width: 100%;
	height: 32px;

	display: flex;
	align-items: center;
	justify-content: center;

	font-size: 14px;
	font-weight: 700;

	${({ $active, theme }) =>
		$active &&
		css`
			border-radius: 5px;
			background-color: ${theme.solidColors.white};
			box-shadow: 0px 2px 4px 0px #00000008;
		`}
`;

const AppToggleButton = ({ children, $active, ...defaultProps }: AppToggleButtonProps) => {
	return (
		<ToggleButton $active={$active} {...defaultProps}>
			{children}
		</ToggleButton>
	);
};

export default AppToggleButton;
