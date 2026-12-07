import axios from 'axios';
import { useContext, useRef, useState } from 'react';
import Swal from 'sweetalert2';
import { ConfigContext } from '../../../Context/ConfigContext';
import { FaFileAlt, FaTrash } from 'react-icons/fa';

const Document = ({ business_id, nextStep }) => {
    const { apiB2BURL } = useContext(ConfigContext);

    const [documentName, setDocumentName] = useState('');
    const [selectedFile, setSelectedFile] = useState(null);
    const [documents, setDocuments] = useState([]);

    const fileInputRef = useRef(null);

    const handleFileChange = (e) => {
        const file = e.target.files[0];

        if (!file) return;

        const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/gif', 'image/webp'];
        if (!allowedTypes.includes(file.type)) {
            Swal.fire({
                icon: 'error',
                title: 'Invalid File Type',
                text: 'Only PDF and image files are allowed.',
            });
            fileInputRef.current.value = null;
            return;
        }

        setSelectedFile(file);
    };

    const handleAddDocument = () => {
        if (!documentName.trim() || !selectedFile) {
            Swal.fire({
                icon: 'warning',
                title: 'Missing Info',
                text: 'Please provide both a document name and select a file.',
            });
            return;
        }

        setDocuments((prev) => [
            ...prev,
            {
                document_name: documentName.trim(),
                document_path: selectedFile,
            },
        ]);

        // Reset
        setDocumentName('');
        setSelectedFile(null);
        fileInputRef.current.value = null;
    };

    const handleRemove = (index) => {
        const updated = [...documents];
        updated.splice(index, 1);
        setDocuments(updated);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const formData = new FormData();
            documents.forEach(({ document_path }) => {
                formData.append('document_path', document_path);
            });
            formData.append('business_id', business_id);
            formData.append(
                'document_names',
                JSON.stringify(documents.map((doc) => doc.document_name))
            );

            const response = await axios.post(
                `${apiB2BURL}/Admin/Masters/BusinessRegistrationDocument`,
                formData
            );

            if (response?.data?.success) {
                Swal.fire({
                    title: 'Success!',
                    text: response?.data?.message,
                    icon: 'success',
                }).then(() => {
                    setDocuments([]);
                    window.location.href = "/";
                });
            }
        } catch (error) {
            console.error(error);
            Swal.fire({
                icon: 'error',
                title: 'Upload Failed',
                text: 'There was an error uploading your documents. Please try again.',
            });
        }
    };

    return (
        <form>
            <div>
                {/* Document Name */}
                <div className="row mb-3">
                   
                   <div className='col-md-9'>
                    <input
                        type="text"
                        className="form-control"
                        value={documentName}
                        onChange={(e) => setDocumentName(e.target.value)}
                        placeholder="Enter document name or title..."   
                        required
                    />
                    </div>
                    <div className='col-md-2'>

<button
                        type="button"
                        className="btn btn-info"
                        
                        onClick={() => fileInputRef.current.click()}
                        style={{ height: '44px' }}
                    >
                        <i className='fas fa-file'></i> Choose File
                    </button>
                     </div>
                     <div className='col-md-1'>

                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        className="form-control"
                        style={{ display: 'none' }}
                        accept=".pdf, image/*" 
                        
                    />

                    <button
                        type="button"
                        className="btn btn-primary"
                        style={{ height: '44px' }}
                        onClick={handleAddDocument}
                    >
                        <i className='fas fa-plus'></i> 
                    </button>
                    </div>
                </div>

                {/* File Input with Custom Button */}
                {
                    documents.length === 0 && (
                        <div className="alert alert-info" role="alert" style={{ textAlign: 'center' }}>
                            No documents added yet. Please add a document to proceed.
                        </div>
                    )
                }
                {/* Uploaded Documents */}
                {documents.length > 0 && (
                    <div>
                        <h5>Uploaded Documents</h5>

                        <table className="table table-bordered">
                            {documents.map((doc, index) => {
                                const file = doc.document_path;
                                const isPdf = file.type === 'application/pdf';
                                const isImage = file.type.startsWith('image/');

                                return (
                                    <tr key={index}>
                                        <td className="d-flex align-items-center" style={{ width: '100%',  }}>
                                    
                                        <div className="d-flex align-items-center">
                                            {isPdf ? (
                                                <FaFileAlt size={24} className="mr-2 text-danger" />
                                            ) : isImage ? (
                                                <FaFileAlt size={24} className="mr-2 text-success" />
                                            ) : (
                                                <FaFileAlt size={24} className="mr-2 text-secondary" />
                                            )}

                                            <p className="mb-0" style={{ fontSize: '12px', fontWeight: '600' }}>{file.name}</p>
                                        </div>
                                        </td><td style={{ width: '50px', textAlign: 'center' }}>
                                        <div className="d-flex align-items-center">
                                        <button
                                            type="button"
                                            className="btn"
                                            style={{ padding: '0.25rem 0.5rem' }}
                                            onClick={() => handleRemove(index)}
                                            aria-label="Remove document"
                                        >
                                            <FaTrash size={8} color='#cc010c'/>
                                        </button>
                                        </div>
                                    
                                    </td></tr>
                                );
                            })}
                        </table>
                    </div>
                )}

                {/* Submit and Back Buttons */}
                <div className="row">
                    <div className="col-md-9"></div>
                    <div className="col-md-3">
                        <div className="d-flex justify-content-end align-items-center gap-2">
                            <button 
                                type="button" 
                                className="btn btn-dark  py-3" 
                                onClick={() => nextStep(1)}
                                style={{ minWidth: '100px' }}
                            >
                                Back
                            </button>
                            <button 
                                type="button" 
                                className="btn btn-primary py-3 ml-2" 
                                disabled={documents.length === 0} 
                                onClick={handleSubmit}
                                style={{ minWidth: '100px' }}
                            >
                                Submit
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </form>
    );
};

export default Document;
