import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import NumberField from '~/components/investment/NumberField.vue'

const baseProps = {
  id: 'amount-input',
  label: 'Valor da Aplicação',
  icon: 'cash-outline',
  unit: 'R$ ,00',
  min: 1,
  modelValue: 1000,
}

describe('NumberField — rendering', () => {
  it('renders label, input attributes, unit and icon', async () => {
    const wrapper = await mountSuspended(NumberField, { props: baseProps })

    expect(wrapper.find('label[for="amount-input"]').text()).toBe('Valor da Aplicação')
    const input = wrapper.find('#amount-input')
    expect(input.exists()).toBe(true)
    expect(input.attributes('type')).toBe('number')
    expect(input.attributes('min')).toBe('1')
    expect(wrapper.text()).toContain('R$ ,00')
    expect(wrapper.find('ion-icon').attributes('name')).toBe('cash-outline')
  })

  it('shows the current value and emits parsed numbers on input', async () => {
    const wrapper = await mountSuspended(NumberField, { props: baseProps })
    const input = wrapper.find('#amount-input')
    expect((input.element as HTMLInputElement).value).toBe('1000')

    await input.setValue('2500')
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([2500])
  })

  it('refreshes the input when the model changes externally', async () => {
    const wrapper = await mountSuspended(NumberField, { props: baseProps })

    await wrapper.setProps({ modelValue: 3000 })

    expect((wrapper.find('#amount-input').element as HTMLInputElement).value).toBe('3000')
  })
})

describe('NumberField — validation', () => {
  it('shows no error for a valid value', async () => {
    const wrapper = await mountSuspended(NumberField, { props: baseProps })

    expect(wrapper.find('.text-rose-700').exists()).toBe(false)
    expect(wrapper.find('#amount-input').classes()).not.toContain('border-rose-600')
  })

  it('marks zero as required and negative values as non-positive', async () => {
    const wrapper = await mountSuspended(NumberField, { props: { ...baseProps, modelValue: 0 } })
    const input = wrapper.find('#amount-input')

    expect(wrapper.find('#amount-error').text()).toBe('Obrigatório')
    expect(input.attributes('aria-invalid')).toBe('true')
    expect(input.attributes('aria-describedby')).toBe('amount-error')
    expect(input.classes()).toContain('border-rose-600')

    await wrapper.setProps({ modelValue: -50 })

    expect(wrapper.find('#amount-error').text()).toBe('Deve ser um número positivo')
  })

  it('emits null and shows the error when a nullable field is cleared', async () => {
    const wrapper = await mountSuspended(NumberField, {
      props: { ...baseProps, id: 'cdb-pre-input', nullable: true, modelValue: 14 },
    })

    await wrapper.find('#cdb-pre-input').setValue('')

    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([null])
    await wrapper.setProps({ modelValue: null })
    expect(wrapper.find('#cdb-pre-error').text()).toBe('Obrigatório')
  })

  it('treats zero as non-positive for a nullable field', async () => {
    const wrapper = await mountSuspended(NumberField, {
      props: { ...baseProps, id: 'cdb-pre-input', nullable: true, modelValue: 0 },
    })

    expect(wrapper.find('#cdb-pre-error').text()).toBe('Deve ser um número positivo')
  })

  it('shows the required error when a required field is cleared without emitting null', async () => {
    const wrapper = await mountSuspended(NumberField, { props: baseProps })
    const input = wrapper.find('#amount-input')

    await input.setValue('')

    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    expect((input.element as HTMLInputElement).value).toBe('')
    expect(wrapper.find('#amount-error').text()).toBe('Obrigatório')
    expect(wrapper.find('#amount-input').classes()).toContain('border-rose-600')
    expect(wrapper.emitted('incomplete')?.at(-1)).toEqual([true])

    await input.setValue('42')

    expect((input.element as HTMLInputElement).value).toBe('42')
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([42])
    expect(wrapper.emitted('incomplete')?.at(-1)).toEqual([false])
    expect(wrapper.find('#amount-error').exists()).toBe(false)
  })

  it('hides the error for an uninitialised required field', async () => {
    const wrapper = await mountSuspended(NumberField, {
      props: { ...baseProps, id: 'selic-input', modelValue: null },
    })

    expect(wrapper.find('.text-rose-700').exists()).toBe(false)
  })

  it('does not emit invalid values when rejectInvalid is set', async () => {
    const wrapper = await mountSuspended(NumberField, {
      props: { ...baseProps, rejectInvalid: true },
    })
    const input = wrapper.find('#amount-input')

    await input.setValue('0')
    expect((input.element as HTMLInputElement).value).toBe('0')
    expect(wrapper.find('#amount-error').text()).toBe('Deve ser um número positivo')
    expect(wrapper.emitted('incomplete')?.at(-1)).toEqual([true])

    await input.setValue('-50')
    expect((input.element as HTMLInputElement).value).toBe('-50')
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()

    await input.setValue('2000')
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([2000])
    expect(wrapper.emitted('incomplete')?.at(-1)).toEqual([false])
    expect(wrapper.find('#amount-error').exists()).toBe(false)
  })
})

describe('NumberField — loading', () => {
  it('renders a skeleton and hides validation while loading', async () => {
    const wrapper = await mountSuspended(NumberField, {
      props: { ...baseProps, id: 'di-input', label: 'Taxa DI', loading: true, modelValue: null },
    })

    expect(wrapper.find('#di-input').exists()).toBe(false)
    expect(wrapper.text()).toContain('Carregando')
    expect(wrapper.find('.text-rose-700').exists()).toBe(false)
  })
})
