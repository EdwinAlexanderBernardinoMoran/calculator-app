import { globalStyles } from '@/styles/global-styles'
import { Text, type TextProps } from 'react-native'

// TextProps son las propiedades que el componente recibe por defecto
interface ThemeTextProps extends TextProps {
    variant?: 'primary' | 'secondary'
}

export default function ThemeText({ children, variant, ...rest }: ThemeTextProps) {
    return (
        <Text
            style={[{ color: 'white', fontFamily: 'SpaceMono' },
            variant === 'primary' ? globalStyles.mainResult : globalStyles.subResult
            ]}
            numberOfLines={1}
            adjustsFontSizeToFit
            {...rest}
        >{children}</Text>
    )
}