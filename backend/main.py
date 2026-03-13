from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse

from models import ResumePayload
from schemas import GenerateResumeResponse, TemplateSchema, TemplatesResponse
from services.pdf_generator import build_resume_pdf

app = FastAPI(title='Resume Builder API', version='1.0.0')

app.add_middleware(
	CORSMiddleware,
	allow_origins=['*'],
	allow_credentials=True,
	allow_methods=['*'],
	allow_headers=['*'],
)

TEMPLATES = [
	TemplateSchema(
		id='minimal',
		name='Minimal Professional',
		description='Clean and ATS-friendly layout for formal applications.',
	),
	TemplateSchema(
		id='sidebar',
		name='Modern Sidebar',
		description='Balanced two-column design with prominent profile details.',
	),
	TemplateSchema(
		id='accent',
		name='Creative Accent',
		description='Modern visual accents while keeping content readable.',
	),
]


@app.get('/templates', response_model=TemplatesResponse)
def get_templates() -> TemplatesResponse:
	return TemplatesResponse(templates=TEMPLATES)


@app.post('/generate-resume', response_model=GenerateResumeResponse)
def generate_resume(payload: ResumePayload) -> GenerateResumeResponse:
	return GenerateResumeResponse(
		status='success',
		message='Resume data validated and generated successfully.',
		data=payload.model_dump(),
	)


@app.post('/export-pdf')
def export_pdf(payload: ResumePayload) -> StreamingResponse:
	pdf_bytes = build_resume_pdf(payload)
	filename = (payload.personal.fullName or 'resume').replace(' ', '_')

	return StreamingResponse(
		iter([pdf_bytes]),
		media_type='application/pdf',
		headers={
			'Content-Disposition': f'attachment; filename={filename}.pdf',
		},
	)


@app.get('/health')
def health() -> dict[str, str]:
	return {'status': 'ok'}
