export interface Slide {
  id: string
  title: string
  titleEn?: string
  description: string
  descriptionEn?: string
  file: string
  date: string
  tags: string[]
  duration?: string
}

export type CourseColor = 'sage' | 'butter' | 'coral' | 'cobalt' | 'lilac' | 'mint'

export interface Course {
  id: string
  code: string
  name: string
  nameEn?: string
  university: string
  universityEn?: string
  semester: string
  semesterEn?: string
  color: CourseColor
  description: string
  descriptionEn?: string
  topicsCount: number
  slides: Slide[]
}

export const useCourses = () => {
  const { locale } = useI18n()

  const rawCourses: Course[] = [
    {
      id: 'compiladores-2',
      code: 'CC-772',
      name: 'Compiladores 2',
      nameEn: 'Compilers 2',
      university: 'Universidad de San Carlos (CUNOC)',
      universityEn: 'San Carlos University (CUNOC)',
      semester: 'Segundo Semestre',
      semesterEn: 'Second Semester',
      color: 'butter',
      description: 'Traducción dirigida por la sintaxis, análisis semántico, generación de código intermedio (C3D), diseño de activaciones de pila y traducción hacia arquitectura RISC-V.',
      descriptionEn: 'Syntax-directed translation, semantic analysis, intermediate code generation (3AC), call stack activation layout, and target code emission for RISC-V architecture.',
      topicsCount: 8,
      slides: [
        {
          id: 'traduccion-semantica',
          title: 'Traducción Dirigida por la Sintaxis y Análisis Semántico',
          titleEn: 'Syntax-Directed Translation & Semantic Analysis',
          description: 'Definiciones S-atribuidas y L-atribuidas, árboles de dependencias, eliminación de recursividad izquierda, esquemas de traducción, sistema de tipos y tabla de símbolos interactiva.',
          descriptionEn: 'S-attributed and L-attributed definitions, dependency graphs, left-recursion elimination, translation schemes, type systems, and interactive symbol & type tables.',
          file: '/slides/compiladores-2/traduccion-semantica.html',
          date: '2026',
          tags: ['TDS', 'Análisis Semántico', 'Sistema de Tipos', 'Tabla de Símbolos', 'Compiladores'],
          duration: '60 min'
        },
        {
          id: 'antlr4-java',
          title: 'ANTLR4 con Java: de la Gramática al AST',
          titleEn: 'ANTLR4 with Java: From Grammar to AST',
          description: 'Generación de analizadores con ANTLR 4.13.2 y Maven, anatomía de gramáticas .g4, lexer, operadores EBNF, precedencia de parser, Listener vs. Visitor y construcción de un AST propio.',
          descriptionEn: 'Parser generation with ANTLR 4.13.2 and Maven, .g4 grammar anatomy, lexer rules, EBNF operators, parser precedence, Listener vs. Visitor patterns, and custom AST construction.',
          file: '/slides/compiladores-2/antlr4-java.html',
          date: '2026',
          tags: ['ANTLR4', 'Java', 'AST', 'Listener & Visitor', 'Compiladores'],
          duration: '60 min'
        },
        {
          id: 'codigo-intermedio',
          title: 'Generación de Código Intermedio (C3D)',
          titleEn: 'Intermediate Code Generation (3AC)',
          description: 'Código de 3 Direcciones (C3D), cuádruplos y triples, control de flujo con etiquetas y saltos, booleanos en cortocircuito, arreglos, Stack y Heap, llamadas recursivas y objetos en C3D.',
          descriptionEn: 'Three-Address Code (3AC), quadruples and triples, control flow with labels and jumps, short-circuit booleans, arrays, Stack and Heap memory, recursive calls, and objects in 3AC.',
          file: '/slides/compiladores-2/codigo-intermedio.html',
          date: '2026',
          tags: ['C3D', 'Cuádruplos', 'Triples', 'Stack & Heap', 'Compiladores'],
          duration: '60 min'
        },
        {
          id: 'risc-v',
          title: 'De Código 3 Direcciones a RISC-V',
          titleEn: 'From 3-Address Code to RISC-V',
          description: 'Traducción de C3D, llamadas de funciones, registros temporales y salvados, convención ABI, frame pointer y simulador de pila interactivo.',
          descriptionEn: '3AC translation, function calls, caller/callee saved registers, ABI conventions, frame pointer, and live interactive stack simulator.',
          file: '/slides/compiladores-2/risc-v.html',
          date: '2024 - 2025',
          tags: ['RISC-V', 'Compiladores', 'C3D', 'Simulador', 'Assembly'],
          duration: '60 min'
        }
      ]
    },
    {
      id: 'ss-1',
      code: 'SS-1',
      name: 'Seminario de Sistemas 1',
      nameEn: 'Systems Seminar 1',
      university: 'Universidad de San Carlos (CUNOC)',
      universityEn: 'San Carlos University (CUNOC)',
      semester: 'Septimo Semestre',
      semesterEn: 'Seventh Semester',
      color: 'cobalt',
      description: 'Conceptos avanzados de infraestructura, computación distribuida, virtualización y tecnologías cloud.',
      descriptionEn: 'Advanced infrastructure concepts, distributed computing, virtualization, and cloud architectures.',
      topicsCount: 4,
      slides: [
        {
          id: 'virtualizacion-grid-computing',
          title: 'Virtualización y Grid Computing',
          titleEn: 'Virtualization & Grid Computing',
          description: 'Hipervisores, contenedores, arquitecturas de clúster, procesamiento distribuido y computación en malla.',
          descriptionEn: 'Hypervisors, containers, cluster computing, distributed processing, and grid topologies.',
          file: '/slides/ss-1/virtualizacion-grid-computing.html',
          date: '2026',
          tags: ['Virtualización', 'Grid Computing', 'Cloud', 'Infraestructura'],
          duration: '50 min'
        },
        {
          id: 'inteligencia-de-negocios',
          title: 'Inteligencia de Negocios: MIS, BI y Data Mining',
          titleEn: 'Business Intelligence: MIS, BI & Data Mining',
          description: 'Sistemas de Información Gerencial (MIS), bodegas de datos (Data Warehouse), modelado dimensional OLAP vs. OLTP, tuberías ETL/ELT y minería de datos.',
          descriptionEn: 'Management Information Systems (MIS), Data Warehousing, OLAP vs. OLTP dimensional modeling, ETL/ELT pipelines, and data mining.',
          file: '/slides/ss-1/inteligencia_de_negocios.html',
          date: '2026',
          tags: ['Business Intelligence', 'Data Warehouse', 'OLAP', 'ETL / ELT', 'Data Mining'],
          duration: '60 min'
        }
      ]
    }
  ]

  const courses = computed(() => {
    const isEn = locale.value === 'en'
    return rawCourses.map(course => ({
      ...course,
      name: isEn && course.nameEn ? course.nameEn : course.name,
      university: isEn && course.universityEn ? course.universityEn : course.university,
      semester: isEn && course.semesterEn ? course.semesterEn : course.semester,
      description: isEn && course.descriptionEn ? course.descriptionEn : course.description,
      slides: course.slides.map(slide => ({
        ...slide,
        title: isEn && slide.titleEn ? slide.titleEn : slide.title,
        description: isEn && slide.descriptionEn ? slide.descriptionEn : slide.description
      }))
    }))
  })

  const getCourse = (id: string) => courses.value.find(c => c.id === id)
  const getSlide = (courseId: string, slideId: string) => {
    const course = getCourse(courseId)
    return course?.slides.find(s => s.id === slideId)
  }

  return {
    courses,
    getCourse,
    getSlide
  }
}
