import BottomSheet from '@gorhom/bottom-sheet'
import { useTranslation } from 'react-i18next'
import { View } from 'react-native'
import { useSharedValue } from 'react-native-reanimated'

import LicencePlateCameraBottomSheetAttachment from '@/components/camera/LicencePlateCameraBottomSheetAttachment'
import Field from '@/components/inputs/Field'
import TextInput from '@/components/inputs/TextInput'
import BottomSheetContent from '@/components/screen-layout/BottomSheet/BottomSheetContent'
import Button from '@/components/shared/Button'
import { useKeyboardHeight } from '@/hooks/useKeyboardHeight'

type Props = {
  licencePlate?: string
  isLoading: boolean
  onContinue: () => Promise<void>
  onChangeLicencePlate: (plate: string) => void
}

const LicencePlateCameraBottomSheet = ({
  licencePlate,
  isLoading,
  onContinue,
  onChangeLicencePlate,
}: Props) => {
  const { t } = useTranslation()

  const animatedPosition = useSharedValue(0)
  const keyboardHeight = useKeyboardHeight()

  return (
    <>
      <LicencePlateCameraBottomSheetAttachment
        animatedPosition={animatedPosition}
        licencePlate={licencePlate}
        onChangeLicencePlate={onChangeLicencePlate}
      />

      <BottomSheet handleComponent={null} enableDynamicSizing animatedPosition={animatedPosition}>
        <BottomSheetContent className="g-2">
          <Field label="EČV">
            <TextInput
              className="h-auto text-center font-source-500medium text-[62px]"
              accessibilityLabel={t('scanLicencePlate.licencePlate')}
              value={licencePlate}
              autoCapitalize="characters"
              onChangeText={onChangeLicencePlate}
            />
          </Field>

          <Button
            testID="licencePlateContinue"
            loading={isLoading}
            disabled={!licencePlate}
            onPress={onContinue}
          >
            {t('scanLicencePlate.next')}
          </Button>

          {/* The sheet is sized by its content, so this spacer enlarges the sheet by the keyboard
              height and keeps the input and button visible right above the keyboard. */}
          {keyboardHeight > 0 ? <View style={{ height: keyboardHeight }} /> : null}
        </BottomSheetContent>
      </BottomSheet>
    </>
  )
}

export default LicencePlateCameraBottomSheet
