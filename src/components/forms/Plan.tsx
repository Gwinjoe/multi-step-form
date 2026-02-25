import { Input } from '../ui/input'
import { Button } from '../ui/button'
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldTitle,
} from '../ui/field'
import { RadioGroup, RadioGroupItem } from '../ui/radio-group'
import { IconArcade, IconPro, IconAdvanced } from '@/components/icons'
import { Switch } from '../ui/switch'

function Plan({ form, next, prev }) {
  const plans = [
    {
      id: 'arcade',
      name: 'Arcade',
      icon: IconArcade,
      price: '$9/mo',
      pricePerYear: '$90/yr',
    },
    {
      id: 'advanced',
      name: 'Advanced',
      icon: IconAdvanced,
      price: '$12/mo',
      pricePerYear: '$120/yr',
    },
    {
      id: 'pro',
      name: 'Pro',
      icon: IconPro,
      price: '$15/mo',
      pricePerYear: '$150/yr',
    },
  ] as const

  return (
    <div className="flex flex-col justify-between h-100">
      <FieldGroup>
        <form.Field
          name="plan"
          children={(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid

            return (
              <RadioGroup
                name={field.name}
                value={field.state.value}
                onValueChange={field.handleChange}
                className="flex gap-3"
              >
                {plans.map((plan) => (
                  <FieldLabel key={plan.id} htmlFor={plan.id} className="flex">
                    <Field data-invalid={isInvalid}>
                      <FieldContent className="flex flex-col gap-8">
                        <plan.icon />
                        <div>
                          <FieldTitle>{plan.name}</FieldTitle>
                          <FieldDescription>{plan.price}</FieldDescription>
                        </div>
                      </FieldContent>
                    </Field>
                    <RadioGroupItem
                      value={plan.id}
                      id={plan.id}
                      aria-invalid={isInvalid}
                      className="hidden"
                    />
                  </FieldLabel>
                ))}
              </RadioGroup>
            )
          }}
        />
        <form.Field
          name="monthly"
          children={(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid

            return (
              <Field
                data-invalid={isInvalid}
                orientation="horizontal"
                className=""
              >
                <FieldLabel
                  htmlFor={field.name}
                  className="bg-primary/5 flex justify-center gap-2 p-2 rounded-md"
                >
                  <p>Monthly</p>
                  <Switch
                    id={field.name}
                    name={field.name}
                    checked={field.state.value}
                    onCheckedChange={field.handleChange}
                    aria-invalid={isInvalid}
                  />
                  <p>Yearly</p>
                </FieldLabel>
              </Field>
            )
          }}
        />
      </FieldGroup>
      <Field
        orientation="horizontal"
        className="flex items-center justify-between"
      >
        <Button
          type="button"
          variant="ghost"
          onClick={prev}
          className="cursor-pointer"
        >
          Go Back
        </Button>

        <Button type="button" onClick={next} className="cursor-pointer">
          Next Step
        </Button>
      </Field>
    </div>
  )
}

export default Plan
