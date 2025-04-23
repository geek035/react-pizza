import styled from 'styled-components';

type AppToggleGroupProps = React.HTMLProps<HTMLUListElement> & {};

const ToggleGroup = styled.ul<AppToggleGroupProps>`
	display: flex;
	flex-direction: column;
	gap: 7px;

	background-color: ${({ theme }) => theme.solidColors.lightBlue};
	border-radius: 10px;

	padding: 7px;

	width: 100%;
`;

const AppToggleGroup = ({ children, ...defaultProps }: AppToggleGroupProps) => {
	const groupItems =
		children instanceof Array ? children.map((child) => <li>{child}</li>) : children;

	return <ToggleGroup {...defaultProps}>{groupItems}</ToggleGroup>;
};

export default AppToggleGroup;
