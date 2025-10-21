# MIMETABucket 📁

Un mini servicio para almacenamiento de imágenes y documentos desarrollado para MIMETA.

## 📋 Descripción

MIMETABucket es una API REST desarrollada en Node.js con TypeScript que permite subir y gestionar archivos de manera organizada en carpetas. El servicio está diseñado para ser desplegado en cPanel y proporciona endpoints para la carga y listado de archivos.

## 🚀 Características

- ✅ **Subida de archivos** con nombres únicos usando UUID
- ✅ **Organización por carpetas** para mejor gestión
- ✅ **Listado de archivos** por carpeta
- ✅ **Servir archivos estáticos** directamente desde la API
- ✅ **CORS habilitado** para integración frontend
- ✅ **TypeScript** para mayor robustez del código
- ✅ **Configuración flexible** con variables de entorno

## 🛠️ Tecnologías Utilizadas

- **Node.js** - Runtime de JavaScript
- **TypeScript** - Superset tipado de JavaScript
- **Express.js** - Framework web para Node.js
- **Multer** - Middleware para manejo de archivos multipart/form-data
- **CORS** - Middleware para habilitar Cross-Origin Resource Sharing
- **dotenv** - Carga de variables de entorno

## 📦 Instalación

### Prerrequisitos

- Node.js (versión 14 o superior)
- npm o yarn

### Pasos de instalación

1. **Clonar el repositorio**
   ```bash
   git clone <url-del-repositorio>
   cd MIMETABucket
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Compilar TypeScript**
   ```bash
   npm run build
   ```

4. **Configurar variables de entorno** (opcional)
   ```bash
   # Crear archivo .env en la raíz del proyecto
   PORT=3000
   ```

## 🚀 Uso

### Desarrollo

Para ejecutar en modo desarrollo con recarga automática:

```bash
npm run dev
```

### Producción

Para ejecutar en modo producción:

```bash
npm start
```

El servidor se ejecutará en el puerto especificado en la variable de entorno `PORT` o por defecto en el puerto `3000`.

## 📚 API Endpoints

### 1. Subir Archivo

**POST** `/api/v1/upload`

Sube un archivo al servidor.

**Parámetros:**
- `file` (multipart/form-data): El archivo a subir
- `folder` (opcional): Nombre de la carpeta donde guardar el archivo (por defecto: "default")

**Respuesta exitosa:**
```json
{
  "success": true,
  "message": "Archivo subido correctamente",
  "data": {
    "originalName": "imagen.jpg",
    "fileName": "uuid-imagen.jpg",
    "folder": "default",
    "size": 1024000,
    "mimeType": "image/jpeg",
    "url": "/files/default/uuid-imagen.jpg"
  }
}
```

### 2. Listar Archivos

**GET** `/api/v1/upload/:folder`

Lista todos los archivos en una carpeta específica.

**Parámetros:**
- `folder` (path parameter): Nombre de la carpeta

**Respuesta exitosa:**
```json
{
  "success": true,
  "folder": "default",
  "files": [
    {
      "name": "uuid-imagen.jpg",
      "url": "http://localhost:3000/api/v1/files/default/uuid-imagen.jpg"
    }
  ]
}
```

### 3. Servir Archivos Estáticos

**GET** `/api/v1/files/:folder/:filename`

Sirve archivos estáticos directamente desde el servidor.

### 4. Health Check

**GET** `/health`

Verifica el estado del servidor.

**Respuesta:**
```json
{
  "status": "ok"
}
```

## 📁 Estructura del Proyecto

```
MIMETABucket/
├── src/
│   ├── config/
│   │   └── server.ts          # Configuración del servidor
│   ├── controllers/
│   │   └── upload.controller.ts # Controladores de carga
│   ├── models/
│   │   └── UploadFileInfo.ts   # Interfaces TypeScript
│   └── routes/
│       └── upload.routes.ts    # Rutas de la API
├── uploads/                    # Directorio de archivos subidos
├── dist/                      # Código compilado
├── app.ts                     # Punto de entrada principal
├── package.json
├── tsconfig.json
└── README.md
```

## 🔧 Configuración

### Variables de Entorno

| Variable | Descripción | Valor por defecto |
|----------|-------------|-------------------|
| `PORT` | Puerto del servidor | `3000` |
| `HOME` | Directorio base para almacenamiento | Directorio home del sistema |

### Estructura de Almacenamiento

Los archivos se almacenan en:
```
{HOME}/storage/uploads/
├── default/           # Carpeta por defecto
├── imagenes/          # Carpeta personalizada
└── documentos/        # Otra carpeta personalizada
```

## 🚀 Despliegue

### cPanel

Este proyecto está optimizado para desplegarse en cPanel:

1. Sube los archivos compilados a tu directorio de cPanel
2. Asegúrate de que el directorio `storage/uploads` tenga permisos de escritura
3. Configura el dominio para que apunte a la aplicación Node.js
4. El endpoint base será `/bucket/api/v1/` (cPanel agrega `/bucket` automáticamente)

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Licencia

Este proyecto está bajo la Licencia ISC. Ver el archivo `LICENSE` para más detalles.

## 👨‍💻 Autor

**Rodri Cárdenas**

---

## 📞 Soporte

Si tienes alguna pregunta o problema, por favor abre un issue en el repositorio.

## 🔄 Changelog

### v1.0.0
- ✅ Implementación inicial
- ✅ Subida de archivos con UUID
- ✅ Organización por carpetas
- ✅ API REST completa
- ✅ Servir archivos estáticos
- ✅ Configuración para cPanel
