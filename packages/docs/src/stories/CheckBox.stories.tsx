import type { StoryObj, Meta } from '@storybook/react-vite'
import { Box, Text, CheckBox, CheckBoxProps } from '@ignite-ui/react'


export default {
    title: 'Form/CheckBox',
    component: CheckBox,
    args: {},
    decorators: [
        (Story)=>{
            return (
                <Box as='label' css={{ display: 'flex', flexDirection: 'row', gap: '$2', }}>
                    {Story()}
                    <Text size='sm'>accept terms of use</Text>
                    
                </Box>
            )
        }
    ],
} as Meta<CheckBoxProps>

export const Primary: StoryObj<CheckBoxProps> = {
   
}
