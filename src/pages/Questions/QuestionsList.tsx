// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import { Plus, Edit, Trash2, Download, Upload } from "lucide-react";
// import { useTable } from "../../hooks/useTable";
// import { mockQuestions } from "../../data/mockData"; // <- make sure mockQuestions has new fields
// import SearchFilter from "../../components/UI/SearchFilter";
// import Button from "../../components/UI/Button";

// const QuestionsList: React.FC = () => {
//   const [questions, setQuestions] = useState(mockQuestions);

//   // useTable hook for pagination + search
//   const {
//     paginatedData,
//     paginationInfo,
//     searchTerm,
//     setSearchTerm,
//     selectedItems,
//     toggleSelectItem,
//     toggleSelectAll,
//     goToPage,
//   } = useTable(questions, 5);

//   // Bulk edit/delete actions
//   const handleBulkAction = (action: "edit" | "delete") => {
//     if (selectedItems.size === 0) return;

//     if (action === "delete") {
//       if (
//         confirm(
//           `Are you sure you want to delete ${selectedItems.size} question(s)?`
//         )
//       ) {
//         const updatedQuestions = questions.filter(
//           (q) => !selectedItems.has(q.id)
//         );
//         setQuestions(updatedQuestions);
//       }
//     }
//   };

//   // Export CSV
//   const handleExportCSV = () => {
//     const headers = [
//       "ID",
//       "Subject",
//       "Status",
//       "Number",
//       "Question",
//       "Correct Option",
//       "Difficulty",
//       "Created By",
//       "Question Date",
//       "Reviewer",
//       "Reviewed At",
//     ].join(",");

//     const rows = questions.map((q) =>
//       [
//         q.id,
//         q.subject,
//         q.status,
//         q.number || "-",
//         `"${q.question.replace(/"/g, '""')}"`,
//         q.correctOption,
//         q.difficulty,
//         q.createdBy,
//         q.questionDate instanceof Date
//           ? q.questionDate.toLocaleString()
//           : "-",
//         q.reviewer,
//         q.reviewedAt instanceof Date ? q.reviewedAt.toLocaleString() : "-",
//       ].join(",")
//     );

//     const csv = [headers, ...rows].join("\n");
//     const blob = new Blob([csv], { type: "text/csv" });
//     const url = window.URL.createObjectURL(blob);
//     const a = document.createElement("a");
//     a.href = url;
//     a.download = "questions.csv";
//     a.click();
//   };

//   // Import CSV (placeholder)
//   const handleImportCSV = () => {
//     const input = document.createElement("input");
//     input.type = "file";
//     input.accept = ".csv";
//     input.onchange = (e) => {
//       const file = (e.target as HTMLInputElement).files?.[0];
//       if (file) {
//         console.log("Importing CSV:", file);
//         alert("CSV import functionality would be implemented here");
//       }
//     };
//     input.click();
//   };

//   // Status summary
//   const statusCounts = {
//     total: questions.length,
//     draft: questions.filter((q) => q.status === "draft").length,
//     review: questions.filter((q) => q.status === "review").length,
//     approved: questions.filter((q) => q.status === "approved").length,
//     live: questions.filter((q) => q.status === "live").length,
//   };

//   const formatDate = (date: Date | null) => {
//     if (!date) return "-";
//     return date.toLocaleString("en-US", {
//       month: "short",
//       day: "numeric",
//       year: "numeric",
//       hour: "numeric",
//       minute: "numeric",
//       hour12: true,
//     });
//   };

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div className="flex items-center justify-between">
//         <div>
//           <h1 className="text-2xl font-bold text-gray-900">Question Bank</h1>
//           <p className="mt-1 text-sm text-gray-600">
//             Manage your question database
//           </p>
//         </div>
//         <div className="flex items-center space-x-3">
//           <Button variant="outline" onClick={handleImportCSV}>
//             <Upload className="w-4 h-4 mr-2" />
//             Import CSV
//           </Button>
//           <Button variant="outline" onClick={handleExportCSV}>
//             <Download className="w-4 h-4 mr-2" />
//             Export CSV
//           </Button>
//           <Link to="/dashboard/questions/add">
//             <Button>
//               <Plus className="w-4 h-4 mr-2" />
//               Add Question
//             </Button>
//           </Link>
//         </div>
//       </div>

//       {/* Question Status Summary */}
//       <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
//         <div className="bg-white rounded-lg shadow-sm border p-4">
//           <h3 className="text-sm font-medium text-gray-600">Total</h3>
//           <p className="text-2xl font-bold text-gray-900 mt-1">
//             {statusCounts.total}
//           </p>
//         </div>
//         <div className="bg-white rounded-lg shadow-sm border p-4">
//           <h3 className="text-sm font-medium text-gray-600">Draft</h3>
//           <p className="text-2xl font-bold text-gray-500 mt-1">
//             {statusCounts.draft}
//           </p>
//         </div>
//         <div className="bg-white rounded-lg shadow-sm border p-4">
//           <h3 className="text-sm font-medium text-gray-600">In Review</h3>
//           <p className="text-2xl font-bold text-orange-600 mt-1">
//             {statusCounts.review}
//           </p>
//         </div>
//         <div className="bg-white rounded-lg shadow-sm border p-4">
//           <h3 className="text-sm font-medium text-gray-600">Approved</h3>
//           <p className="text-2xl font-bold text-purple-600 mt-1">
//             {statusCounts.approved}
//           </p>
//         </div>
//         <div className="bg-white rounded-lg shadow-sm border p-4">
//           <h3 className="text-sm font-medium text-gray-600">Live</h3>
//           <p className="text-2xl font-bold text-green-600 mt-1">
//             {statusCounts.live}
//           </p>
//         </div>
//       </div>

//       {/* Search */}
//       <SearchFilter
//         searchTerm={searchTerm}
//         onSearchChange={setSearchTerm}
//         placeholder="Search questions..."
//       />

//       {/* Bulk Actions */}
//       {selectedItems.size > 0 && (
//         <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
//           <div className="flex items-center justify-between">
//             <span className="text-sm text-blue-700">
//               {selectedItems.size} question(s) selected
//             </span>
//             <div className="flex items-center space-x-2">
//               <Button
//                 size="sm"
//                 variant="outline"
//                 onClick={() => handleBulkAction("edit")}
//               >
//                 <Edit className="w-4 h-4 mr-1" />
//                 Edit
//               </Button>
//               <Button
//                 size="sm"
//                 variant="danger"
//                 onClick={() => handleBulkAction("delete")}
//               >
//                 <Trash2 className="w-4 h-4 mr-1" />
//                 Delete
//               </Button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Replaced Table */}
//       <div className="overflow-x-auto border rounded-lg">
//         <table className="table-auto border-collapse border border-gray-300 w-full text-sm">
//           <thead>
//             <tr className="bg-gray-100">
//               <th className="border px-4 py-2">ID</th>
//               <th className="border px-4 py-2">Subject</th>
//               <th className="border px-4 py-2">Status</th>
//               <th className="border px-4 py-2">Number</th>
//               <th className="border px-4 py-2">Question</th>
//               <th className="border px-4 py-2">Correct option</th>
//               <th className="border px-4 py-2">Difficulty</th>
//               <th className="border px-4 py-2">Created by</th>
//               <th className="border px-4 py-2">Question date</th>
//               <th className="border px-4 py-2">Reviewer</th>
//               <th className="border px-4 py-2">Reviewed at</th>
//             </tr>
//           </thead>
//           <tbody>
//             {paginatedData.map((q) => (
//               <tr key={q.id} className="hover:bg-gray-50">
//                 <td className="border px-4 py-2">{q.id}</td>
//                 <td className="border px-4 py-2">{q.subject}</td>
//                 <td className="border px-4 py-2">{q.status}</td>
//                 <td className="border px-4 py-2">{q.number || "-"}</td>
//                 <td className="border px-4 py-2">{q.question}</td>
//                 <td className="border px-4 py-2">{q.correctOption}</td>
//                 <td className="border px-4 py-2">{q.difficulty}</td>
//                 <td className="border px-4 py-2">{q.createdBy}</td>
//                 <td className="border px-4 py-2">
//                   {formatDate(q.questionDate)}
//                 </td>
//                 <td className="border px-4 py-2">{q.reviewer}</td>
//                 <td className="border px-4 py-2">{formatDate(q.reviewedAt)}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* Pagination */}
//       <div className="flex justify-end mt-4 space-x-2">
//         {Array.from({ length: paginationInfo.totalPages }, (_, i) => (
//           <Button
//             key={i + 1}
//             size="sm"
//             variant={paginationInfo.currentPage === i + 1 ? "primary" : "outline"}
//             onClick={() => goToPage(i + 1)}
//           >
//             {i + 1}
//           </Button>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default QuestionsList;























import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Edit, Trash2, Download, Upload } from 'lucide-react';
import { useTable } from '../../hooks/useTable';
import { mockQuestions } from '../../data/mockData';
import { TableColumn } from '../../types';
import Table from '../../components/UI/Table';
import SearchFilter from '../../components/UI/SearchFilter';
import Button from '../../components/UI/Button';

const QuestionsList: React.FC = () => {
  const [questions, setQuestions] = useState(mockQuestions);

  // Define the table columns
  const columns: TableColumn[] = [
    { key: 'id', label: 'ID', sortable: true, width: '80px' },
    { key: 'subject', label: 'Subject', sortable: true },
    { key: 'status', label: 'Status', sortable: true },
    { key: 'number', label: 'Number', sortable: true },
    { key: 'question', label: 'Question', sortable: true },
    { key: 'correctOption', label: 'Correct Option', sortable: true },
    { key: 'difficulty', label: 'Difficulty', sortable: true },
    { key: 'createdBy', label: 'Created By', sortable: true },
    { key: 'questionDate', label: 'Question Date', sortable: true },
    { key: 'reviewer', label: 'Reviewer', sortable: true },
    { key: 'date', label: 'Reviewed At', sortable: true },
   
  ];

  // useTable hook for pagination + search
  const {
    paginatedData,
    paginationInfo,
    searchTerm,
    setSearchTerm,
    selectedItems,
    toggleSelectItem,
    toggleSelectAll,
    goToPage
  } = useTable(questions, 5);

  // Bulk edit/delete actions
  const handleBulkAction = (action: 'edit' | 'delete') => {
    if (selectedItems.size === 0) return;

    if (action === 'delete') {
      if (confirm(`Are you sure you want to delete ${selectedItems.size} question(s)?`)) {
        const updatedQuestions = questions.filter(q => !selectedItems.has(q.id));
        setQuestions(updatedQuestions);
      }
    }
  };

  // Export CSV
  const handleExportCSV = () => {
    const headers = [
      'ID',
      'Subject',
      'Question',
      'Difficulty',
      'Status',
      'Reviewer',
      'Correct Option',
      'Explanation',
      'Date'
    ].join(',');

    const rows = questions.map(q => [
      q.id,
      q.subject,
      `"${q.question.replace(/"/g, '""')}"`,
      q.difficulty,
      q.status,
      q.reviewer || '-',
      q.correctOption,
      `"${q.explanations.replace(/"/g, '""')}"`,
      q.date instanceof Date ? q.date.toLocaleDateString() : q.date
    ].join(','));

    const csv = [headers, ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'questions.csv';
    a.click();
  };

  // Import CSV (placeholder)
  const handleImportCSV = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.csv';
    input.onchange = e => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        console.log('Importing CSV:', file);
        alert('CSV import functionality would be implemented here');
      }
    };
    input.click();
  };

  // Status summary
  const statusCounts = {
    total: questions.length,
    draft: questions.filter(q => q.status === 'draft').length,
    review: questions.filter(q => q.status === 'review').length,
    approved: questions.filter(q => q.status === 'approved').length,
    live: questions.filter(q => q.status === 'live').length
  };

  // Format data before passing to Table (convert Date → string)
  const formattedData = paginatedData.map(q => ({
    ...q,
    date: q.date instanceof Date ? q.date.toLocaleDateString() : q.date
  }));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Question Bank</h1>
          <p className="mt-1 text-sm text-gray-600">
            Manage your question database
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" onClick={handleImportCSV}>
            <Upload className="w-4 h-4 mr-2" />
            Import CSV
          </Button>
          <Button variant="outline" onClick={handleExportCSV}>
            <Download className="w-4 h-4 mr-2" />
            Export CSV
          </Button>
          <Link to="/dashboard/questions/add">
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Add Question
            </Button>
          </Link>
        </div>
      </div>

      {/* Question Status Summary */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="bg-white rounded-lg shadow-sm border p-4">
          <h3 className="text-sm font-medium text-gray-600">Total</h3>
          <p className="text-2xl font-bold text-gray-900 mt-1">{statusCounts.total}</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border p-4">
          <h3 className="text-sm font-medium text-gray-600">Draft</h3>
          <p className="text-2xl font-bold text-gray-500 mt-1">{statusCounts.draft}</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border p-4">
          <h3 className="text-sm font-medium text-gray-600">In Review</h3>
          <p className="text-2xl font-bold text-orange-600 mt-1">{statusCounts.review}</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border p-4">
          <h3 className="text-sm font-medium text-gray-600">Approved</h3>
          <p className="text-2xl font-bold text-purple-600 mt-1">{statusCounts.approved}</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border p-4">
          <h3 className="text-sm font-medium text-gray-600">Live</h3>
          <p className="text-2xl font-bold text-green-600 mt-1">{statusCounts.live}</p>
        </div>
      </div>

      {/* Search */}
      <SearchFilter
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        placeholder="Search questions..."
      />

      {/* Bulk Actions */}
      {selectedItems.size > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-blue-700">
              {selectedItems.size} question(s) selected
            </span>
            <div className="flex items-center space-x-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => handleBulkAction('edit')}
              >
                <Edit className="w-4 h-4 mr-1" />
                Edit
              </Button>
              <Button
                size="sm"
                variant="danger"
                onClick={() => handleBulkAction('delete')}
              >
                <Trash2 className="w-4 h-4 mr-1" />
                Delete
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Table */}
      <Table
        columns={columns}
        data={formattedData}
        selectedItems={selectedItems}
        onSelectItem={toggleSelectItem}
        onSelectAll={toggleSelectAll}
        paginationInfo={paginationInfo}
        onPageChange={goToPage}
      />
    </div>
  );
};

export default QuestionsList;
