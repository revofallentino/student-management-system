// App.tsx

import { useEffect, useMemo, useState } from 'react';

interface Student {
  id: string;
  name: string;
  nim: string;
  email: string;
  class: string;
  year: number;
  gpa: number;
  status: 'active' | 'graduated' | 'dropout';
  createdAt: Date;
}

interface StudentFormData {
  name: string;
  nim: string;
  email: string;
  class: string;
  year: number;
  gpa: number;
  status: 'active' | 'graduated' | 'dropout';
}

interface StudentFormProps {
  onSubmit: (data: StudentFormData) => void;
  onClose: () => void;
  initialData?: Student | null;
}

interface StudentCardProps {
  student: Student;
  onEdit: (student: Student) => void;
  onDelete: (id: string) => void;
}

function StudentCard({
  student,
  onEdit,
  onDelete
}: StudentCardProps) {

  const getStatusColor = () => {

    switch (student.status) {

      case 'active':
        return 'bg-green-100 text-green-700';

      case 'graduated':
        return 'bg-blue-100 text-blue-700';

      case 'dropout':
        return 'bg-red-100 text-red-700';

      default:
        return '';

    }

  };

  return (
    <div
      className="
      bg-white
      rounded-3xl
      shadow-lg
      p-6
      border
      border-gray-200
      hover:-translate-y-2
      hover:shadow-2xl
      transition-all
      duration-300
    "
    >

      <div className="flex justify-between items-start mb-5">

        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            {student.name}
          </h2>

          <p className="text-gray-500 text-sm">
            {student.email}
          </p>
        </div>

        <span
          className={`
            px-3
            py-1
            rounded-full
            text-sm
            font-semibold
            ${getStatusColor()}
          `}
        >
          {student.status}
        </span>

      </div>

      <div className="space-y-2 text-gray-700">

        <p>
          <span className="font-semibold">
            NIM:
          </span>{' '}
          {student.nim}
        </p>

        <p>
          <span className="font-semibold">
            Kelas:
          </span>{' '}
          {student.class}
        </p>

        <p>
          <span className="font-semibold">
            Tahun:
          </span>{' '}
          {student.year}
        </p>

        <p>
          <span className="font-semibold">
            IPK:
          </span>{' '}
          {student.gpa.toFixed(2)}
        </p>

      </div>

      <div className="flex gap-3 mt-6">

        <button
          onClick={() => onEdit(student)}
          className="
          flex-1
          bg-yellow-400
          hover:bg-yellow-500
          text-white
          py-2
          rounded-xl
          font-semibold
          transition
        "
        >
          Edit
        </button>

        <button
          onClick={() => onDelete(student.id)}
          className="
          flex-1
          bg-red-500
          hover:bg-red-600
          text-white
          py-2
          rounded-xl
          font-semibold
          transition
        "
        >
          Delete
        </button>

      </div>

    </div>
  );
}

function StudentForm({
  onSubmit,
  onClose,
  initialData
}: StudentFormProps) {

  const [formData, setFormData] =
    useState<StudentFormData>({
      name: initialData?.name || '',
      nim: initialData?.nim || '',
      email: initialData?.email || '',
      class: initialData?.class || '',
      year: initialData?.year || 2023,
      gpa: initialData?.gpa || 0,
      status: initialData?.status || 'active'
    });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement
    >
  ) => {

    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });

  };

  const handleNumberChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {

    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: Number(value)
    });

  };

  const handleSubmit = (
    e: React.FormEvent<HTMLFormElement>
  ) => {

    e.preventDefault();

    onSubmit(formData);

    onClose();

  };

  return (
    <div
      className="
      fixed
      inset-0
      bg-black/50
      flex
      items-center
      justify-center
      z-50
      p-5
    "
    >

      <div
        className="
        bg-white
        rounded-3xl
        shadow-2xl
        w-full
        max-w-2xl
        p-8
      "
      >

        <div className="flex justify-between items-center mb-6">

          <h2 className="text-3xl font-bold text-gray-800">

            {initialData
              ? 'Edit Student'
              : 'Add Student'}

          </h2>

          <button
            onClick={onClose}
            className="
            text-gray-500
            hover:text-black
            text-2xl
          "
          >
            ×
          </button>

        </div>

        <form
          onSubmit={handleSubmit}
          className="grid md:grid-cols-2 gap-5"
        >

          <input
            type="text"
            name="name"
            placeholder="Nama"
            value={formData.name}
            onChange={handleChange}
            className="border p-3 rounded-xl"
            required
          />

          <input
            type="text"
            name="nim"
            placeholder="NIM"
            value={formData.nim}
            onChange={handleChange}
            className="border p-3 rounded-xl"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="border p-3 rounded-xl"
            required
          />

          <input
            type="text"
            name="class"
            placeholder="Kelas"
            value={formData.class}
            onChange={handleChange}
            className="border p-3 rounded-xl"
            required
          />

          <input
            type="number"
            name="year"
            placeholder="Tahun"
            value={formData.year}
            onChange={handleNumberChange}
            className="border p-3 rounded-xl"
            required
          />

          <input
            type="number"
            name="gpa"
            placeholder="IPK"
            value={formData.gpa}
            onChange={handleNumberChange}
            className="border p-3 rounded-xl"
            step="0.01"
            min="0"
            max="4"
            required
          />

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="
            border
            p-3
            rounded-xl
            md:col-span-2
          "
          >

            <option value="active">
              Active
            </option>

            <option value="graduated">
              Graduated
            </option>

            <option value="dropout">
              Dropout
            </option>

          </select>

          <button
            type="submit"
            className="
            md:col-span-2
            bg-blue-500
            hover:bg-blue-600
            text-white
            py-3
            rounded-xl
            font-semibold
            transition
          "
          >

            {initialData
              ? 'Update Student'
              : 'Save Student'}

          </button>

        </form>

      </div>

    </div>
  );
}

function App() {

  const [students, setStudents] =
    useState<Student[]>([]);

  const [search, setSearch] =
    useState('');

  const [filterStatus, setFilterStatus] =
    useState('all');

  const [showModal, setShowModal] =
    useState(false);

  const [editingStudent, setEditingStudent] =
    useState<Student | null>(null);

  // LOAD DATA FROM LOCAL STORAGE
  useEffect(() => {

    const savedStudents =
      localStorage.getItem('students');

    if (savedStudents) {

      setStudents(
        JSON.parse(savedStudents)
      );

    } else {

      setStudents([
        {
          id: '1',
          name: 'Budi Santoso',
          nim: '23.11.5001',
          email: 'budi@mail.com',
          class: 'IF-A',
          year: 2023,
          gpa: 3.82,
          status: 'active',
          createdAt: new Date()
        }
      ]);

    }

  }, []);

  // SAVE TO LOCAL STORAGE
  useEffect(() => {

    localStorage.setItem(
      'students',
      JSON.stringify(students)
    );

  }, [students]);

  const handleAddStudent = (
    data: StudentFormData
  ) => {

    const newStudent: Student = {
      id: Date.now().toString(),
      ...data,
      createdAt: new Date()
    };

    setStudents([
      ...students,
      newStudent
    ]);

  };

  const handleDeleteStudent = (
    id: string
  ) => {

    const confirmDelete =
      window.confirm(
        'Yakin ingin menghapus data?'
      );

    if (!confirmDelete) return;

    setStudents(
      students.filter(
        student => student.id !== id
      )
    );

  };

  const handleEditStudent = (
    student: Student
  ) => {

    setEditingStudent(student);

    setShowModal(true);

  };

  const handleUpdateStudent = (
    data: StudentFormData
  ) => {

    if (!editingStudent) return;

    setStudents(
      students.map(student =>
        student.id === editingStudent.id
          ? {
              ...student,
              ...data
            }
          : student
      )
    );

    setEditingStudent(null);

  };

  const filteredStudents = useMemo(() => {

    return students.filter(student => {

      const searchMatch =
        student.name
          .toLowerCase()
          .includes(search.toLowerCase());

      const statusMatch =
        filterStatus === 'all'
          ? true
          : student.status === filterStatus;

      return searchMatch && statusMatch;

    });

  }, [students, search, filterStatus]);

  const totalStudents =
    students.length;

  const activeStudents =
    students.filter(
      s => s.status === 'active'
    ).length;

  const averageGPA =
    students.length > 0
      ? (
          students.reduce(
            (sum, s) => sum + s.gpa,
            0
          ) / students.length
        ).toFixed(2)
      : '0.00';

  return (
    <div
      className="
      min-h-screen
      bg-gradient-to-br
      from-blue-100
      via-white
      to-purple-100
      p-8
    "
    >

      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-10">

          <h1
            className="
            text-5xl
            font-black
            text-gray-800
            mb-3
          "
          >
            Student Management System
          </h1>

          <p className="text-gray-500 text-lg">
            React + TypeScript + Tailwind CSS
          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-5 mb-10">

          <div
            className="
            bg-white
            p-6
            rounded-3xl
            shadow-lg
          "
          >
            <p className="text-gray-500">
              Total Students
            </p>

            <h2 className="text-4xl font-bold mt-2">
              {totalStudents}
            </h2>
          </div>

          <div
            className="
            bg-white
            p-6
            rounded-3xl
            shadow-lg
          "
          >
            <p className="text-gray-500">
              Active Students
            </p>

            <h2 className="text-4xl font-bold mt-2 text-green-500">
              {activeStudents}
            </h2>
          </div>

          <div
            className="
            bg-white
            p-6
            rounded-3xl
            shadow-lg
          "
          >
            <p className="text-gray-500">
              Average GPA
            </p>

            <h2 className="text-4xl font-bold mt-2 text-blue-500">
              {averageGPA}
            </h2>
          </div>

        </div>

        <div
          className="
          bg-white
          rounded-3xl
          shadow-lg
          p-5
          mb-8
          flex
          flex-col
          md:flex-row
          gap-4
        "
        >

          <input
            type="text"
            placeholder="Search student..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="
            flex-1
            border
            p-3
            rounded-xl
          "
          />

          <select
            value={filterStatus}
            onChange={(e) =>
              setFilterStatus(e.target.value)
            }
            className="
            border
            p-3
            rounded-xl
          "
          >

            <option value="all">
              All Status
            </option>

            <option value="active">
              Active
            </option>

            <option value="graduated">
              Graduated
            </option>

            <option value="dropout">
              Dropout
            </option>

          </select>

          <button
            onClick={() => {

              setEditingStudent(null);

              setShowModal(true);

            }}
            className="
            bg-blue-500
            hover:bg-blue-600
            text-white
            px-6
            py-3
            rounded-xl
            font-semibold
            transition
          "
          >
            + Add Student
          </button>

        </div>

        {filteredStudents.length === 0 ? (

          <div
            className="
            bg-white
            rounded-3xl
            shadow-lg
            p-16
            text-center
          "
          >

            <h2 className="text-3xl font-bold text-gray-700">
              No Students Found
            </h2>

            <p className="text-gray-500 mt-3">
              Try adding a new student
            </p>

          </div>

        ) : (

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

            {filteredStudents.map(student => (

              <StudentCard
                key={student.id}
                student={student}
                onEdit={handleEditStudent}
                onDelete={handleDeleteStudent}
              />

            ))}

          </div>

        )}

      </div>

      {showModal && (

        <StudentForm
          initialData={editingStudent}
          onClose={() => {

            setShowModal(false);

            setEditingStudent(null);

          }}
          onSubmit={
            editingStudent
              ? handleUpdateStudent
              : handleAddStudent
          }
        />

      )}

    </div>
  );
}

export default App;