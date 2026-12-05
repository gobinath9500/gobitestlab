import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import Modal from '@/components/Modal';
import { useToasts, ToastContainer, type ToastKind } from '@/components/Toast';
import {
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  Clock,
  Plus,
  RefreshCw,
  Trash2,
  User,
  UserPlus,
  XCircle,
} from 'lucide-react';

interface Employee {
  id: string;
  name: string;
  email: string;
  department: string;
  role: string;
  status: 'Active' | 'Inactive';
  joiningDate: string;
}

interface EmployeeFormValues {
  id: string;
  name: string;
  email: string;
  department: string;
  role: string;
  status: 'Active' | 'Inactive';
  joiningDate: string;
}

interface SortState {
  field: 'id' | 'name' | 'department' | 'joiningDate' | null;
  dir: 'asc' | 'desc';
}

const INITIAL_EMPLOYEES: Employee[] = [
  { id: 'EMP-001', name: 'Sarah Mitchell', email: 'sarah.mitchell@testcorp.com', department: 'Engineering', role: 'Senior QA Engineer', status: 'Active', joiningDate: '2023-01-15' },
  { id: 'EMP-002', name: 'David Chen', email: 'david.chen@testcorp.com', department: 'QA', role: 'Test Automation Lead', status: 'Active', joiningDate: '2022-06-20' },
  { id: 'EMP-003', name: 'Priya Sharma', email: 'priya.sharma@testcorp.com', department: 'Product', role: 'Product Manager', status: 'Active', joiningDate: '2021-03-10' },
  { id: 'EMP-004', name: 'Marcus Wright', email: 'marcus.wright@testcorp.com', department: 'Design', role: 'UX Designer', status: 'Inactive', joiningDate: '2023-11-05' },
  { id: 'EMP-005', name: 'Elena Rossi', email: 'elena.rossi@testcorp.com', department: 'DevOps', role: 'Site Reliability Engineer', status: 'Active', joiningDate: '2022-09-14' },
  { id: 'EMP-006', name: 'Jamal Okonkwo', email: 'jamal.okonkwo@testcorp.com', department: 'Support', role: 'Technical Support Specialist', status: 'Active', joiningDate: '2023-02-28' },
  { id: 'EMP-007', name: 'Aisha Khan', email: 'aisha.khan@testcorp.com', department: 'QA', role: 'QA Analyst', status: 'Active', joiningDate: '2024-01-22' },
  { id: 'EMP-008', name: 'Luis Fernandez', email: 'luis.fernandez@testcorp.com', department: 'Engineering', role: 'Frontend Developer', status: 'Inactive', joiningDate: '2022-12-03' },
  { id: 'EMP-009', name: 'Mei Lin', email: 'mei.lin@testcorp.com', department: 'Product', role: 'Product Analyst', status: 'Active', joiningDate: '2023-07-18' },
  { id: 'EMP-010', name: 'Omar Hassan', email: 'omar.hassan@testcorp.com', department: 'Finance', role: 'Finance Analyst', status: 'Active', joiningDate: '2021-08-12' },
  { id: 'EMP-011', name: 'Fiona Clarke', email: 'fiona.clarke@testcorp.com', department: 'HR', role: 'HR Coordinator', status: 'Inactive', joiningDate: '2023-05-30' },
  { id: 'EMP-012', name: 'Raj Patel', email: 'raj.patel@testcorp.com', department: 'Engineering', role: 'Backend Developer', status: 'Active', joiningDate: '2022-11-07' },
  { id: 'EMP-013', name: 'Sophie Dubois', email: 'sophie.dubois@testcorp.com', department: 'Marketing', role: 'Marketing Manager', status: 'Active', joiningDate: '2024-03-11' },
  { id: 'EMP-014', name: 'Tomas Novak', email: 'tomas.novak@testcorp.com', department: 'DevOps', role: 'Cloud Engineer', status: 'Active', joiningDate: '2023-10-01' },
  { id: 'EMP-015', name: 'Grace Okafor', email: 'grace.okafor@testcorp.com', department: 'QA', role: 'Automation Engineer', status: 'Active', joiningDate: '2023-04-19' },
];

const DEPARTMENTS = [...new Set(INITIAL_EMPLOYEES.map((e) => e.department))].sort();

const PAGE_SIZES = [5, 10, 15];


const initialSort: SortState = { field: null, dir: 'asc' };

const emptyForm: EmployeeFormValues = {
  id: '',
  name: '',
  email: '',
  department: '',
  role: '',
  status: 'Active',
  joiningDate: '',
};

function formatDate(iso: string): string {
  const d = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
}

function emailIsValid(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export default function TablesPaginationLab() {
  const { toasts, show, dismiss } = useToasts();

  const [employees, setEmployees] = useState<Employee[]>(() => [...INITIAL_EMPLOYEES]);
  const [searchQuery, setSearchQuery] = useState('');
  const [deptFilter, setDeptFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [sort, setSort] = useState<SortState>(initialSort);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  const [addModalOpen, setAddModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Employee | null>(null);

  const [addForm, setAddForm] = useState<EmployeeFormValues>(() => ({ ...emptyForm }));
  const [editForm, setEditForm] = useState<EmployeeFormValues>(() => ({ ...emptyForm }));
  const [addErrors, setAddErrors] = useState<Partial<Record<keyof EmployeeFormValues, string>>>({});
  const [editErrors, setEditErrors] = useState<Partial<Record<keyof EmployeeFormValues, string>>>({});

  const fireToast = useCallback((kind: ToastKind, message: string) => show(kind, message), [show]);

  const resetFormState = useCallback(() => {
    setAddForm({ ...emptyForm });
    setEditForm({ ...emptyForm });
    setAddErrors({});
    setEditErrors({});
  }, []);

  const validateForm = useCallback((values: EmployeeFormValues): Partial<Record<keyof EmployeeFormValues, string>> => {
    const errors: Partial<Record<keyof EmployeeFormValues, string>> = {};
    if (!values.id.trim()) errors.id = 'Employee ID is required.';
    if (!values.name.trim()) errors.name = 'Full name is required.';
    if (!values.email.trim()) errors.email = 'Email is required.';
    else if (!emailIsValid(values.email)) errors.email = 'Please enter a valid email address.';
    if (!values.department) errors.department = 'Please select a department.';
    if (!values.role.trim()) errors.role = 'Role is required.';
    if (!values.joiningDate) errors.joiningDate = 'Joining date is required.';
    return errors;
  }, []);

  const isDuplicate = useCallback(
    (values: EmployeeFormValues, excludeId?: string): boolean => {
      const normId = values.id.trim().toUpperCase();
      const normEmail = values.email.trim().toLowerCase();
      return employees.some(
        (e) => (excludeId ? e.id !== excludeId : true) && e.id.toUpperCase() === normId && e.email.toLowerCase() === normEmail,
      ) ||
        employees.some(
          (e) => (excludeId ? e.id !== excludeId : true) && e.id.toUpperCase() === normId,
        ) ||
        employees.some(
          (e) => (excludeId ? e.id !== excludeId : true) && e.email.toLowerCase() === normEmail,
        );
    },
    [employees],
  );

  const filteredAndSorted = useMemo(() => {
    let result = employees.filter((e) => {
      const q = searchQuery.trim().toLowerCase();
      if (q && !e.name.toLowerCase().includes(q) && !e.email.toLowerCase().includes(q) && !e.id.toLowerCase().includes(q)) return false;
      if (deptFilter && e.department !== deptFilter) return false;
      if (statusFilter && e.status !== statusFilter) return false;
      return true;
    });

    if (sort.field) {
      result = [...result].sort((a, b) => {
        let av: string | number = a[sort.field!] as string | number;
        let bv: string | number = b[sort.field!] as string | number;
        if (typeof av === 'string') av = av.toLowerCase();
        if (typeof bv === 'string') bv = bv.toLowerCase();
        const aStr = av === null || av === undefined ? '' : String(av);
        const bStr = bv === null || bv === undefined ? '' : String(bv);
        let cmp = 0;
        if (aStr < bStr) cmp = -1;
        else if (aStr > bStr) cmp = 1;
        return sort.dir === 'asc' ? cmp : -cmp;
      });
    }
    return result;
  }, [employees, searchQuery, deptFilter, statusFilter, sort]);

  const totalPages = Math.max(1, Math.ceil(filteredAndSorted.length / pageSize));

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, deptFilter, statusFilter, sort.field, sort.dir]);

  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(totalPages);
  }, [totalPages, pageSize, currentPage]);

  const paginated = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredAndSorted.slice(start, start + pageSize);
  }, [filteredAndSorted, currentPage, pageSize]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value);
  const handleClearSearch = () => setSearchQuery('');

  const handleSort = (field: SortState['field']) => {
    setSort((prev) => {
      if (prev.field === field && prev.dir === 'asc') return { field, dir: 'desc' };
      if (prev.field === field && prev.dir === 'desc') return { field: null, dir: 'asc' };
      return { field, dir: 'asc' };
    });
  };

  const handleAdd = (e: FormEvent) => {
    e.preventDefault();
    const errors = validateForm(addForm);
    if (Object.keys(errors).length > 0) { setAddErrors(errors); return; }
    if (isDuplicate(addForm)) { setAddErrors({ id: 'An employee with this ID or email already exists.' }); return; }
    const next: Employee = { ...addForm, id: addForm.id.trim().toUpperCase(), email: addForm.email.trim(), status: addForm.status };
    setEmployees((prev) => [next, ...prev]);
    setAddModalOpen(false);
    resetFormState();
    fireToast('success', `Employee ${next.name} added successfully.`);
  };

  const handleEditSave = (e: FormEvent) => {
    e.preventDefault();
    if (!editingEmployee) return;
    const errors = validateForm(editForm);
    if (Object.keys(errors).length > 0) { setEditErrors(errors); return; }
    if (isDuplicate(editForm, editingEmployee.id)) { setEditErrors({ id: 'An employee with this ID or email already exists.' }); return; }
    const updated: Employee = { ...editForm, id: editForm.id.trim().toUpperCase(), email: editForm.email.trim(), status: editForm.status };
    setEmployees((prev) => prev.map((e) => (e.id === editingEmployee.id ? updated : e)));
    setEditModalOpen(false);
    setEditingEmployee(null);
    resetFormState();
    fireToast('success', `Employee ${updated.name} updated successfully.`);
  };

  const handleDeleteConfirm = () => {
    if (!deleteTarget) return;
    setEmployees((prev) => prev.filter((e) => e.id !== deleteTarget.id));
    setDeleteModalOpen(false);
    setDeleteTarget(null);
    fireToast('success', `Employee ${deleteTarget.name} deleted successfully.`);
  };

  const handleResetData = () => {
    setEmployees([...INITIAL_EMPLOYEES]);
    setSearchQuery('');
    setDeptFilter('');
    setStatusFilter('');
    setSort(initialSort);
    setCurrentPage(1);
    fireToast('success', 'Demo data reset to the original 15 records.');
  };

  const openAdd = () => { resetFormState(); setAddModalOpen(true); };
  const openEdit = (emp: Employee) => { setEditingEmployee(emp); setEditForm({ ...emp }); setEditErrors({}); setEditModalOpen(true); };
  const openDelete = (emp: Employee) => { setDeleteTarget(emp); setDeleteModalOpen(true); };

  const pageButtons = useMemo(() => {
    const buttons: number[] = [];
    const maxVisible = 5;
    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) buttons.push(i);
    } else {
      buttons.push(1);
      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);
      if (start > 2) buttons.push(-1);
      for (let i = start; i <= end; i++) buttons.push(i);
      if (end < totalPages - 1) buttons.push(-1);
      buttons.push(totalPages);
    }
    return buttons;
  }, [totalPages, currentPage]);

  return (
    <div className="w-full" data-testid="tables-pagination-lab-page">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate-500">
        <Link to="/" className="inline-flex items-center gap-1.5 hover:text-blue-600">
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Link>
      </nav>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 bg-gradient-to-r from-amber-50 via-orange-50 to-white px-6 py-8 sm:px-10">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-orange-400 shadow-sm">
              <UserPlus className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Tables &amp; Pagination Lab
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                Practise searching, sorting, filtering and pagination on a realistic employee
                directory, plus add, edit and delete row operations driven entirely by local demo
                data.
              </p>
            </div>
          </div>
        </div>

        <div className="px-6 py-8 sm:px-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">Employee directory</h2>
              <p className="mt-1 text-sm text-slate-500">
                {employees.length} total records &bull; {filteredAndSorted.length} matching
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={openAdd}
                data-testid="add-employee-button"
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-amber-500 to-orange-400 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-90"
              >
                <Plus className="h-4 w-4" />
                Add Employee
              </button>
              <button
                type="button"
                onClick={handleResetData}
                data-testid="reset-data-button"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
              >
                <RefreshCw className="h-4 w-4" />
                Reset Data
              </button>
            </div>
          </div>

          {/* Search + filters */}
          <div className="mt-6 grid gap-4 sm:grid-cols-12">
            <div className="sm:col-span-6 lg:col-span-8">
              <label htmlFor="employee-search" className="block text-sm font-medium text-slate-700 mb-1.5">
                Search by name, email or ID
              </label>
              <div className="relative">
                <input
                  id="employee-search"
                  data-testid="search-input"
                  type="search"
                  autoComplete="off"
                  placeholder="Type to filter employees…"
                  value={searchQuery}
                  onChange={handleSearchChange}
                  className="block w-full rounded-lg border border-slate-300 px-3.5 py-2.5 pr-10 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
                {searchQuery.trim() && (
                  <button
                    type="button"
                    onClick={handleClearSearch}
                    data-testid="clear-search"
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-600"
                    aria-label="Clear search"
                  >
                    <XCircle className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>

            <div className="sm:col-span-3 lg:col-span-2">
              <label htmlFor="department-filter" className="block text-sm font-medium text-slate-700 mb-1.5">
                Department
              </label>
              <select
                id="department-filter"
                data-testid="department-filter"
                value={deptFilter}
                onChange={(e) => setDeptFilter(e.target.value)}
                className="block w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                <option value="">All departments</option>
                {DEPARTMENTS.map((d) => (
                  <option key={d} value={d} data-testid={`department-option-${d}`}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-3 lg:col-span-2">
              <label htmlFor="status-filter" className="block text-sm font-medium text-slate-700 mb-1.5">
                Status
              </label>
              <select
                id="status-filter"
                data-testid="status-filter"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="block w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                <option value="">All statuses</option>
                <option value="Active" data-testid="status-option-active">Active</option>
                <option value="Inactive" data-testid="status-option-inactive">Inactive</option>
              </select>
            </div>
          </div>

          {/* Table */}
          <div className="mt-6 overflow-x-auto rounded-lg border border-slate-200">
            <table
              data-testid="employee-table"
              className="w-full text-sm text-left border-collapse"
              aria-label="Employee directory"
            >
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-4 py-3 font-semibold text-slate-500 uppercase tracking-wider">ID</th>
                  <th className="px-4 py-3 font-semibold text-slate-500 uppercase tracking-wider cursor-pointer select-none hover:bg-slate-100" onClick={() => handleSort('name')} role="button" aria-label="Sort by Name" aria-sort={sort.field === 'name' ? (sort.dir === 'asc' ? 'ascending' : 'descending') : 'none'}>
                    Name {sort.field === 'name' ? (sort.dir === 'asc' ? <ChevronUp className="ml-1 h-3 w-3" /> : <ChevronDown className="ml-1 h-3 w-3" />) : null}
                  </th>
                  <th className="px-4 py-3 font-semibold text-slate-500 uppercase tracking-wider cursor-pointer select-none hover:bg-slate-100" onClick={() => handleSort('department')} role="button" aria-label="Sort by Department" aria-sort={sort.field === 'department' ? (sort.dir === 'asc' ? 'ascending' : 'descending') : 'none'}>
                    Department {sort.field === 'department' ? (sort.dir === 'asc' ? <ChevronUp className="ml-1 h-3 w-3" /> : <ChevronDown className="ml-1 h-3 w-3" />) : null}
                  </th>
                  <th className="px-4 py-3 font-semibold text-slate-500 uppercase tracking-wider cursor-pointer select-none hover:bg-slate-100" onClick={() => handleSort('joiningDate')} role="button" aria-label="Sort by Joining Date" aria-sort={sort.field === 'joiningDate' ? (sort.dir === 'asc' ? 'ascending' : 'descending') : 'none'}>
                    Joining Date {sort.field === 'joiningDate' ? (sort.dir === 'asc' ? <ChevronUp className="ml-1 h-3 w-3" /> : <ChevronDown className="ml-1 h-3 w-3" />) : null}
                  </th>
                  <th className="px-4 py-3 font-semibold text-slate-500 uppercase tracking-wider">Role</th>
                  <th className="px-4 py-3 font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                  <th className="px-4 py-3 font-semibold text-slate-500 uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {paginated.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-8 text-center text-sm text-slate-500">
                      No employees match your search and filters.
                    </td>
                  </tr>
                ) : (
                  paginated.map((emp) => (
                    <tr
                      key={emp.id}
                      data-testid={`employee-row-${emp.id}`}
                      className="hover:bg-slate-50 transition-colors"
                    >
                      <td className="px-4 py-3 text-sm font-medium text-slate-900">{emp.id}</td>
                      <td className="px-4 py-3 text-sm text-slate-900">{emp.name}</td>
                      <td className="px-4 py-3 text-sm text-slate-700">{emp.department}</td>
                      <td className="px-4 py-3 text-sm text-slate-700">{formatDate(emp.joiningDate)}</td>
                      <td className="px-4 py-3 text-sm text-slate-700">{emp.role}</td>
                      <td className="px-4 py-3 text-sm">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            emp.status === 'Active'
                              ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                              : 'border-slate-200 bg-slate-50 text-slate-700'
                          }`}
                        >
                          {emp.status === 'Active' ? <Clock className="h-3 w-3" /> : null}
                          {emp.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => openEdit(emp)}
                          data-testid={`edit-employee-${emp.id}`}
                          className="inline-flex items-center gap-1 rounded-md border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-blue-600 hover:bg-blue-50"
                          aria-label={`Edit ${emp.name}`}
                        >
                          <User className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => openDelete(emp)}
                          data-testid={`delete-employee-${emp.id}`}
                          className="ml-2 inline-flex items-center gap-1 rounded-md border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50"
                          aria-label={`Delete ${emp.name}`}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Empty state when no records at all */}
          {employees.length === 0 && (
            <div className="mt-6 flex flex-col items-center justify-center rounded-lg border border-dashed border-slate-200 bg-slate-50 px-8 py-10 text-center">
              <User className="mb-3 h-8 w-8 text-slate-400" />
              <p className="text-sm font-medium text-slate-900">No employee records.</p>
              <p className="mt-1 text-sm text-slate-500">Add an employee or reset the demo data to restore records.</p>
            </div>
          )}

          {/* Pagination controls */}
          {filteredAndSorted.length > 0 && (
            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <span>Showing</span>
                <span className="font-semibold text-slate-900">
                  {Math.min((currentPage - 1) * pageSize + 1, filteredAndSorted.length)}&ndash;
                  {Math.min(currentPage * pageSize, filteredAndSorted.length)}
                </span>
                <span>of</span>
                <span className="font-semibold text-slate-900">{filteredAndSorted.length}</span>
                <span>entries</span>
              </div>

              <div className="flex items-center gap-3">
                <label htmlFor="page-size" className="text-sm text-slate-600 hidden sm:block">Rows per page:</label>
                <select
                  id="page-size"
                  data-testid="page-size-select"
                  value={pageSize}
                  onChange={(e) => setPageSize(Number(e.target.value))}
                  className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                >
                  {PAGE_SIZES.map((size) => (
                    <option key={size} value={size} data-testid={`page-size-option-${size}`}>
                      {size}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  data-testid="previous-page"
                  aria-label="Previous page"
                  className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 disabled:opacity-50 disabled:pointer-events-none transition-colors hover:bg-slate-50"
                >
                  Previous
                </button>
                {pageButtons.map((b) => {
                  if (b === -1) {
                    return (
                      <span key="ellipsis" className="px-2 text-sm text-slate-400">
                        &hellip;
                      </span>
                    );
                  }
                  const active = b === currentPage;
                  return (
                    <button
                      key={b}
                      type="button"
                      onClick={() => setCurrentPage(b)}
                      aria-label={`Page ${b}`}
                      aria-current={active ? 'page' : undefined}
                      className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                        active
                          ? 'bg-blue-600 text-white'
                          : 'border border-slate-300 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {b}
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  data-testid="next-page"
                  aria-label="Next page"
                  className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 disabled:opacity-50 disabled:pointer-events-none transition-colors hover:bg-slate-50"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Add Employee Modal */}
      <Modal
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        title="Add Employee"
        description="Enter the employee details below. Employee ID and email must be unique."
        testId="add-employee-modal"
      >
        <form onSubmit={handleAdd} noValidate className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="add-id" className="block text-sm font-medium text-slate-700 mb-1.5">
                Employee ID <span className="text-red-500">*</span>
              </label>
              <input
                id="add-id"
                data-testid="add-employee-id"
                type="text"
                autoComplete="off"
                placeholder="e.g. EMP-016"
                value={addForm.id}
                onChange={(e) => setAddForm((p) => ({ ...p, id: e.target.value }))}
                className={`block w-full rounded-lg border px-3 py-2 text-sm ${addErrors.id ? 'border-red-400 text-red-800' : 'border-slate-300 text-slate-900'} focus:outline-none focus:ring-2 focus:ring-${addErrors.id ? 'red-100' : 'blue-100'} focus:border-${addErrors.id ? 'red-500' : 'blue-500'}`}
              />
              {addErrors.id && <p className="mt-1 text-xs font-medium text-red-600" data-testid="add-employee-id-error" role="alert">{addErrors.id}</p>}
            </div>
            <div>
              <label htmlFor="add-name" className="block text-sm font-medium text-slate-700 mb-1.5">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                id="add-name"
                data-testid="add-employee-name"
                type="text"
                autoComplete="name"
                placeholder="Jane Doe"
                value={addForm.name}
                onChange={(e) => setAddForm((p) => ({ ...p, name: e.target.value }))}
                className={`block w-full rounded-lg border px-3 py-2 text-sm ${addErrors.name ? 'border-red-400 text-red-800' : 'border-slate-300 text-slate-900'} focus:outline-none focus:ring-2 focus:ring-${addErrors.name ? 'red-100' : 'blue-100'} focus:border-${addErrors.name ? 'red-500' : 'blue-500'}`}
              />
              {addErrors.name && <p className="mt-1 text-xs font-medium text-red-600" data-testid="add-employee-name-error" role="alert">{addErrors.name}</p>}
            </div>
          </div>
          <div>
            <label htmlFor="add-email" className="block text-sm font-medium text-slate-700 mb-1.5">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              id="add-email"
              data-testid="add-employee-email"
              type="email"
              autoComplete="email"
              placeholder="jane@example.com"
              value={addForm.email}
              onChange={(e) => setAddForm((p) => ({ ...p, email: e.target.value }))}
              className={`block w-full rounded-lg border px-3 py-2 text-sm ${addErrors.email ? 'border-red-400 text-red-800' : 'border-slate-300 text-slate-900'} focus:outline-none focus:ring-2 focus:ring-${addErrors.email ? 'red-100' : 'blue-100'} focus:border-${addErrors.email ? 'red-500' : 'blue-500'}`}
            />
            {addErrors.email && <p className="mt-1 text-xs font-medium text-red-600" data-testid="add-employee-email-error" role="alert">{addErrors.email}</p>}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="add-department" className="block text-sm font-medium text-slate-700 mb-1.5">
                Department <span className="text-red-500">*</span>
              </label>
              <select
                id="add-department"
                data-testid="add-employee-department"
                value={addForm.department}
                onChange={(e) => setAddForm((p) => ({ ...p, department: e.target.value }))}
                className={`block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm ${addErrors.department ? 'border-red-400' : ''} focus:outline-none focus:ring-2 focus:ring-${addErrors.department ? 'red-100' : 'blue-100'} focus:border-${addErrors.department ? 'red-500' : 'blue-500'}`}
              >
                <option value="">Select department</option>
                {DEPARTMENTS.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
              {addErrors.department && <p className="mt-1 text-xs font-medium text-red-600" data-testid="add-employee-department-error" role="alert">{addErrors.department}</p>}
            </div>
            <div>
              <label htmlFor="add-role" className="block text-sm font-medium text-slate-700 mb-1.5">
                Role <span className="text-red-500">*</span>
              </label>
              <input
                id="add-role"
                data-testid="add-employee-role"
                type="text"
                autoComplete="off"
                placeholder="e.g. QA Engineer"
                value={addForm.role}
                onChange={(e) => setAddForm((p) => ({ ...p, role: e.target.value }))}
                className={`block w-full rounded-lg border px-3 py-2 text-sm ${addErrors.role ? 'border-red-400 text-red-800' : 'border-slate-300 text-slate-900'} focus:outline-none focus:ring-2 focus:ring-${addErrors.role ? 'red-100' : 'blue-100'} focus:border-${addErrors.role ? 'red-500' : 'blue-500'}`}
              />
              {addErrors.role && <p className="mt-1 text-xs font-medium text-red-600" data-testid="add-employee-role-error" role="alert">{addErrors.role}</p>}
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="add-status" className="block text-sm font-medium text-slate-700 mb-1.5">
                Status
              </label>
              <select
                id="add-status"
                data-testid="add-employee-status"
                value={addForm.status}
                onChange={(e) => setAddForm((p) => ({ ...p, status: e.target.value as 'Active' | 'Inactive' }))}
                className="block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500"
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
            <div>
              <label htmlFor="add-joining-date" className="block text-sm font-medium text-slate-700 mb-1.5">
                Joining Date <span className="text-red-500">*</span>
              </label>
              <input
                id="add-joining-date"
                data-testid="add-employee-joining-date"
                type="date"
                value={addForm.joiningDate}
                onChange={(e) => setAddForm((p) => ({ ...p, joiningDate: e.target.value }))}
                className={`block w-full rounded-lg border px-3 py-2 text-sm ${addErrors.joiningDate ? 'border-red-400 text-red-800' : 'border-slate-300 text-slate-900'} focus:outline-none focus:ring-2 focus:ring-${addErrors.joiningDate ? 'red-100' : 'blue-100'} focus:border-${addErrors.joiningDate ? 'red-500' : 'blue-500'}`}
              />
              {addErrors.joiningDate && <p className="mt-1 text-xs font-medium text-red-600" data-testid="add-employee-joining-date-error" role="alert">{addErrors.joiningDate}</p>}
            </div>
          </div>
          <footer className="flex flex-col gap-3 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() => setAddModalOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              data-testid="save-employee-button"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-amber-500 to-orange-400 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-90"
            >
              <UserPlus className="h-4 w-4" />
              Save Employee
            </button>
          </footer>
        </form>
      </Modal>

      {/* Edit Employee Modal */}
      <Modal
        open={editModalOpen}
        onClose={() => { setEditModalOpen(false); setEditingEmployee(null); }}
        title="Edit Employee"
        description={editingEmployee ? `Update details for ${editingEmployee.name} (${editingEmployee.id}).` : ''}
        testId="edit-employee-modal"
      >
        {editingEmployee ? (
          <form onSubmit={handleEditSave} noValidate className="space-y-4">
            <input type="hidden" value={editingEmployee.id} readOnly />
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="edit-id" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Employee ID <span className="text-red-500">*</span>
                </label>
                <input
                  id="edit-id"
                  data-testid="edit-employee-id"
                  type="text"
                  autoComplete="off"
                  value={editForm.id}
                  onChange={(e) => setEditForm((p) => ({ ...p, id: e.target.value }))}
                  className={`block w-full rounded-lg border px-3 py-2 text-sm ${editErrors.id ? 'border-red-400 text-red-800' : 'border-slate-300 text-slate-900'} focus:outline-none focus:ring-2 focus:ring-${editErrors.id ? 'red-100' : 'blue-100'} focus:border-${editErrors.id ? 'red-500' : 'blue-500'}`}
                />
                {editErrors.id && <p className="mt-1 text-xs font-medium text-red-600" data-testid="edit-employee-id-error" role="alert">{editErrors.id}</p>}
              </div>
              <div>
                <label htmlFor="edit-name" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  id="edit-name"
                  data-testid="edit-employee-name"
                  type="text"
                  autoComplete="name"
                  value={editForm.name}
                  onChange={(e) => setEditForm((p) => ({ ...p, name: e.target.value }))}
                  className={`block w-full rounded-lg border px-3 py-2 text-sm ${editErrors.name ? 'border-red-400 text-red-800' : 'border-slate-300 text-slate-900'} focus:outline-none focus:ring-2 focus:ring-${editErrors.name ? 'red-100' : 'blue-100'} focus:border-${editErrors.name ? 'red-500' : 'blue-500'}`}
                />
                {editErrors.name && <p className="mt-1 text-xs font-medium text-red-600" data-testid="edit-employee-name-error" role="alert">{editErrors.name}</p>}
              </div>
            </div>
            <div>
              <label htmlFor="edit-email" className="block text-sm font-medium text-slate-700 mb-1.5">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                id="edit-email"
                data-testid="edit-employee-email"
                type="email"
                autoComplete="email"
                value={editForm.email}
                onChange={(e) => setEditForm((p) => ({ ...p, email: e.target.value }))}
                className={`block w-full rounded-lg border px-3 py-2 text-sm ${editErrors.email ? 'border-red-400 text-red-800' : 'border-slate-300 text-slate-900'} focus:outline-none focus:ring-2 focus:ring-${editErrors.email ? 'red-100' : 'blue-100'} focus:border-${editErrors.email ? 'red-500' : 'blue-500'}`}
              />
              {editErrors.email && <p className="mt-1 text-xs font-medium text-red-600" data-testid="edit-employee-email-error" role="alert">{editErrors.email}</p>}
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="edit-department" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Department <span className="text-red-500">*</span>
                </label>
                <select
                  id="edit-department"
                  data-testid="edit-employee-department"
                  value={editForm.department}
                  onChange={(e) => setEditForm((p) => ({ ...p, department: e.target.value }))}
                  className={`block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm ${editErrors.department ? 'border-red-400' : ''} focus:outline-none focus:ring-2 focus:ring-${editErrors.department ? 'red-100' : 'blue-100'} focus:border-${editErrors.department ? 'red-500' : 'blue-500'}`}
                >
                  <option value="">Select department</option>
                  {DEPARTMENTS.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
                {editErrors.department && <p className="mt-1 text-xs font-medium text-red-600" data-testid="edit-employee-department-error" role="alert">{editErrors.department}</p>}
              </div>
              <div>
                <label htmlFor="edit-role" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Role <span className="text-red-500">*</span>
                </label>
                <input
                  id="edit-role"
                  data-testid="edit-employee-role"
                  type="text"
                  autoComplete="off"
                  value={editForm.role}
                  onChange={(e) => setEditForm((p) => ({ ...p, role: e.target.value }))}
                  className={`block w-full rounded-lg border px-3 py-2 text-sm ${editErrors.role ? 'border-red-400 text-red-800' : 'border-slate-300 text-slate-900'} focus:outline-none focus:ring-2 focus:ring-${editErrors.role ? 'red-100' : 'blue-100'} focus:border-${editErrors.role ? 'red-500' : 'blue-500'}`}
                />
                {editErrors.role && <p className="mt-1 text-xs font-medium text-red-600" data-testid="edit-employee-role-error" role="alert">{editErrors.role}</p>}
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="edit-status" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Status
                </label>
                <select
                  id="edit-status"
                  data-testid="edit-employee-status"
                  value={editForm.status}
                onChange={(e) => setEditForm((p) => ({ ...p, status: e.target.value as 'Active' | 'Inactive' }))}
                className="block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500"
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
            <div>
              <label htmlFor="edit-joining-date" className="block text-sm font-medium text-slate-700 mb-1.5">
                Joining Date <span className="text-red-500">*</span>
              </label>
                <input
                  id="edit-joining-date"
                  data-testid="edit-employee-joining-date"
                  type="date"
                  value={editForm.joiningDate}
                  onChange={(e) => setEditForm((p) => ({ ...p, joiningDate: e.target.value }))}
                  className={`block w-full rounded-lg border px-3 py-2 text-sm ${editErrors.joiningDate ? 'border-red-400 text-red-800' : 'border-slate-300 text-slate-900'} focus:outline-none focus:ring-2 focus:ring-${editErrors.joiningDate ? 'red-100' : 'blue-100'} focus:border-${editErrors.joiningDate ? 'red-500' : 'blue-500'}`}
                />
                {editErrors.joiningDate && <p className="mt-1 text-xs font-medium text-red-600" data-testid="edit-employee-joining-date-error" role="alert">{editErrors.joiningDate}</p>}
              </div>
            </div>
            <footer className="flex flex-col gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => { setEditModalOpen(false); setEditingEmployee(null); }}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                data-testid="save-employee-button"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-amber-500 to-orange-400 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-90"
              >
                <User className="h-4 w-4" />
                Save Changes
              </button>
            </footer>
          </form>
        ) : null}
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        open={deleteModalOpen}
        onClose={() => { setDeleteModalOpen(false); setDeleteTarget(null); }}
        title="Delete Employee"
        description={deleteTarget ? `Are you sure you want to delete ${deleteTarget.name} (${deleteTarget.id})? This cannot be undone.` : ''}
        testId="delete-employee-modal"
      >
        {deleteTarget ? (
          <div className="space-y-4">
            <div className="text-sm text-slate-700">
              <p><span className="font-semibold text-slate-900">{deleteTarget.name}</span> &bull; {deleteTarget.department}</p>
              <p className="mt-1">Email: {deleteTarget.email}</p>
            </div>
            <footer className="flex flex-col gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => { setDeleteModalOpen(false); setDeleteTarget(null); }}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeleteConfirm}
                data-testid="confirm-delete-button"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-opacity hover:bg-red-700"
              >
                <Trash2 className="h-4 w-4" />
                Delete
              </button>
            </footer>
          </div>
        ) : null}
      </Modal>

      <ToastContainer toasts={toasts} onDismiss={dismiss} />
    </div>
  );
}
