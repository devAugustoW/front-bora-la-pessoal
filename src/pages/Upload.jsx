import { useState } from 'react'
import './Upload.css'

function Upload() {
    const [selectedFile, setSelectedFile] = useState(null)

    const handleFileChange = (e) => {
        const file = e.target.files[0]
        if (file) {
            setSelectedFile(file)
        }
    }

    const handleUpload = () => {
        if (selectedFile) {
            alert(`Arquivo selecionado: ${selectedFile.name}\n\nEsta funcionalidade será integrada com o backend futuramente.`)
        }
    }

    return (
        <div className="upload">
            <div className="upload__container">
                <div className="upload__header">
                    <h2>Upload de Vídeo</h2>
                    <p className="upload__subtitle">
                        Faça upload do vídeo da aula para análise de emoções e comportamento.
                    </p>
                </div>

                <div className="upload__card">
                    <div className="upload__icon">🎥</div>

                    <h3 className="upload__title">Selecione um vídeo</h3>
                    <p className="upload__description">
                        Formatos aceitos: MP4, AVI, MOV
                    </p>

                    <label className="upload__btn-label">
                        <input
                            type="file"
                            accept="video/*"
                            onChange={handleFileChange}
                            className="upload__input"
                        />
                        <span className="upload__btn">Escolher arquivo</span>
                    </label>

                    {selectedFile && (
                        <div className="upload__selected">
                            <p className="upload__filename">📁 {selectedFile.name}</p>
                            <p className="upload__filesize">
                                {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                            </p>
                            <button onClick={handleUpload} className="upload__submit">
                                Fazer Upload
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default Upload

