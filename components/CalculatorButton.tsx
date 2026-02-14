import { Colors } from '@/constants/theme';
import { globalStyles } from '@/styles/global-styles';
import { Pressable, Text } from 'react-native';

interface Props {
    label: string;
    color?: string;
    blackText?: boolean;
    doubleSize?: boolean;

    onPress: () => void;
}

const CalculatorButton = ({ label, color = Colors.darkGray, blackText = false, doubleSize = false, onPress }: Props) => {
    return (
        <Pressable style={({ pressed }) => ({
            ...globalStyles.button,
            backgroundColor: color,
            opacity: pressed ? 0.8 : 1,
            width: doubleSize ? 144 : 62
        })} onPress={onPress} >
            <Text style={{
                ...globalStyles.buttonText,
                color: blackText ? Colors.textBlack : Colors.textPrimary,
            }}>{label}</Text>
        </Pressable>
    )
}

export default CalculatorButton;