<script setup>
  const props = defineProps({
    modelValue: {
      type: [Date, String, null],
      default: null,
    },
    disabledDates: {
      type: Function,
      default: () => () => false,
    },
  });
  const emit = defineEmits(['update:modelValue']);

  const MONTH_NAMES = [
    'Enero',
    'Febrero',
    'Marzo',
    'Abril',
    'Mayo',
    'Junio',
    'Julio',
    'Agosto',
    'Septiembre',
    'Octubre',
    'Noviembre',
    'Diciembre',
  ];

  const DAYS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];

  const datepickerValue = ref('');
  const month = ref(0);
  const year = ref(0);
  const no_of_days = ref([]);
  const blankdays = ref([]);
  const selectedDate = ref(null);

  function initDate() {
    const today = new Date();
    month.value = today.getMonth();
    year.value = today.getFullYear();
    getNoOfDays();

    if (!props.modelValue) {
      selectedDate.value = today;
      emit('update:modelValue', today.toISOString());
    } else {
      selectedDate.value = new Date(props.modelValue);
    }
  }

  function isToday(date) {
    const today = new Date();
    const d = new Date(year.value, month.value, date);
    return today.toDateString() === d.toDateString();
  }

  function isSelected(date) {
    if (!selectedDate.value) return false;
    const d = new Date(year.value, month.value, date);
    return selectedDate.value.toDateString() === d.toDateString();
  }

  function selectDate(date) {
    const newDate = new Date(year.value, month.value, date);
    selectedDate.value = newDate;
    console.log(
      '[DatePicker] Día seleccionado:',
      date,
      'Fecha completa:',
      newDate,
    );

    // Crear fecha en formato ISO sin conversión de zona horaria
    const isoDate = `${newDate.getFullYear()}-${String(
      newDate.getMonth() + 1,
    ).padStart(2, '0')}-${String(newDate.getDate()).padStart(
      2,
      '0',
    )}T12:00:00.000Z`;
    console.log('[DatePicker] ISO generado:', isoDate);
    emit('update:modelValue', isoDate);
  }
  function getNoOfDays() {
    const daysInMonth = new Date(year.value, month.value + 1, 0).getDate();
    const dayOfWeek = (new Date(year.value, month.value, 1).getDay() + 6) % 7;
    blankdays.value = Array.from({ length: dayOfWeek }, (_, i) => i);

    no_of_days.value = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  }

  function prevMonth() {
    month.value--;
    if (month.value < 0) {
      month.value = 11;
      year.value--;
    }
    getNoOfDays();
  }

  function nextMonth() {
    month.value++;
    if (month.value > 11) {
      month.value = 0;
      year.value++;
    }
    getNoOfDays();
  }

  function isDisabled(day) {
    const d = new Date(year.value, month.value, day);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const limit = new Date();
    limit.setMonth(today.getMonth() + 2);
    limit.setHours(0, 0, 0, 0);
    return d < today || d > limit || d.getDay() === 6;
  }

  onMounted(initDate);

  watch(
    () => props.modelValue,
    (newVal) => {
      console.log('[DatePicker] modelValue cambió a:', newVal);
      if (!newVal) return;

      let dateObj = newVal instanceof Date ? newVal : new Date(newVal);
      if (
        !selectedDate.value ||
        dateObj.getTime() !== selectedDate.value.getTime()
      ) {
        selectedDate.value = dateObj;
        month.value = dateObj.getMonth();
        year.value = dateObj.getFullYear();
        getNoOfDays();
        console.log('[DatePicker] Actualizado desde watcher:', dateObj);
      }
    },
    { immediate: true },
  );
</script>

<template>
  <div class="relative w-80">
    <div class="bg-white mt-2 rounded-lg shadow p-4 w-full z-10">
      <!-- Encabezado mes -->
      <div class="flex justify-between items-center mb-2">
        <button
          @click="prevMonth"
          class="p-1 rounded-full text-gray-800 hover:bg-gray-200 transition"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-5 w-5 text-gray-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>
        <div class="flex items-baseline">
          <span class="text-lg font-bold text-gray-800">{{
            MONTH_NAMES[month]
          }}</span>
          <span class="ml-1 text-lg text-gray-600 font-normal">{{ year }}</span>
        </div>
        <button
          @click="nextMonth"
          class="p-1 rounded-full text-gray-800 hover:bg-gray-200 transition"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-5 w-5 text-gray-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>

      <!-- Días de la semana -->
      <div
        class="grid grid-cols-7 text-center font-bold text-gray-600 text-xs mb-3"
      >
        <div v-for="(day, index) in DAYS" :key="index">{{ day }}</div>
      </div>

      <!-- Celdas en blanco + días -->
      <div class="grid grid-cols-7 text-center">
        <div
          v-for="blank in blankdays"
          :key="'b' + blank"
          class="border p-1 border-transparent text-sm"
        ></div>

        <div
          v-for="day in no_of_days"
          :key="day"
          @click="!isDisabled(day) && selectDate(day)"
          :class="[
            isToday(day) ? 'ring-2 ring-blue-400' : '',
            isSelected(day)
              ? 'bg-blue-500 text-white'
              : 'text-gray-700 hover:bg-blue-200',
            isDisabled(day)
              ? 'opacity-50 cursor-not-allowed hover:bg-white'
              : '',
          ]"
          class="cursor-pointer rounded-full py-1 mb-1 transition"
        >
          {{ day }}
        </div>
      </div>
    </div>
  </div>
</template>
