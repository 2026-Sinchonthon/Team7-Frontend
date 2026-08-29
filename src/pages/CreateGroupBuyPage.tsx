import { type FormEvent, type ReactNode, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { Button } from '@/components/ui/Button'
import { useCreateGroupBuy } from '@/features/groupbuy/queries'
import type { CreateGroupBuyPayload } from '@/features/groupbuy/api'

const EMPTY: CreateGroupBuyPayload = {
  title: '',
  storeName: '',
  category: '',
  description: '',
  deliveryFee: 3000,
  minOrderAmount: 20000,
  capacity: 4,
  meetupPlace: '',
  deadline: '',
}

export function CreateGroupBuyPage() {
  const navigate = useNavigate()
  const create = useCreateGroupBuy()
  const [form, setForm] = useState<CreateGroupBuyPayload>(EMPTY)

  const update = <K extends keyof CreateGroupBuyPayload>(
    key: K,
    value: CreateGroupBuyPayload[K],
  ) => setForm((prev) => ({ ...prev, [key]: value }))

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const created = await create.mutateAsync({
      ...form,
      deadline: new Date(form.deadline).toISOString(),
    })
    navigate(`/group-buys/${created.id}`)
  }

  return (
    <form onSubmit={onSubmit} className="flex-1 space-y-4 p-4">
      <h1 className="text-lg font-bold">공구 열기</h1>

      <Field label="제목">
        <input
          required
          value={form.title}
          onChange={(e) => update('title', e.target.value)}
          placeholder="예) 신촌 OO치킨 같이 시켜요"
          className="input"
        />
      </Field>

      <div className="grid grid-cols-2 gap-3">
        <Field label="가게 이름">
          <input
            required
            value={form.storeName}
            onChange={(e) => update('storeName', e.target.value)}
            className="input"
          />
        </Field>
        <Field label="카테고리">
          <input
            required
            value={form.category}
            onChange={(e) => update('category', e.target.value)}
            placeholder="치킨 / 분식 / 카페..."
            className="input"
          />
        </Field>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <Field label="배달비(원)">
          <input
            type="number"
            min={0}
            step={500}
            value={form.deliveryFee}
            onChange={(e) => update('deliveryFee', Number(e.target.value))}
            className="input"
          />
        </Field>
        <Field label="최소주문(원)">
          <input
            type="number"
            min={0}
            step={1000}
            value={form.minOrderAmount}
            onChange={(e) => update('minOrderAmount', Number(e.target.value))}
            className="input"
          />
        </Field>
        <Field label="모집 인원">
          <input
            type="number"
            min={2}
            value={form.capacity}
            onChange={(e) => update('capacity', Number(e.target.value))}
            className="input"
          />
        </Field>
      </div>

      <Field label="수령 장소">
        <input
          required
          value={form.meetupPlace}
          onChange={(e) => update('meetupPlace', e.target.value)}
          placeholder="예) 이대역 2번 출구"
          className="input"
        />
      </Field>

      <Field label="주문 마감 시각">
        <input
          required
          type="datetime-local"
          value={form.deadline}
          onChange={(e) => update('deadline', e.target.value)}
          className="input"
        />
      </Field>

      <Field label="설명">
        <textarea
          rows={4}
          value={form.description}
          onChange={(e) => update('description', e.target.value)}
          className="input"
        />
      </Field>

      {create.isError && (
        <p className="text-sm text-red-500">
          {(create.error as Error).message}
        </p>
      )}

      <Button
        type="submit"
        size="lg"
        className="w-full"
        disabled={create.isPending}
      >
        {create.isPending ? '생성 중...' : '공구 만들기'}
      </Button>
    </form>
  )
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block space-y-1">
      <span className="text-sm font-medium text-gray-600">{label}</span>
      {children}
    </label>
  )
}
