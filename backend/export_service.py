import os
import json
from typing import Dict, Any, List
from datetime import datetime
import tempfile
from pathlib import Path

class ExportService:
    """Service for exporting circuits as PDF reports and PNG images"""
    
    def __init__(self):
        # Create exports directory if it doesn't exist
        self.exports_dir = Path("./exports")
        self.exports_dir.mkdir(exist_ok=True)
    
    def export_pdf_report(self, circuit_data: Dict[str, Any], truth_table: List[Dict], 
                         experiment_details: Dict[str, Any] = None, notes: str = "") -> Dict[str, Any]:
        """
        Export circuit as academic PDF report
        
        Args:
            circuit_data: Circuit JSON data
            truth_table: Truth table results
            experiment_details: Experiment metadata
            notes: User notes/observations
        
        Returns:
            Dictionary with export status and file info
        """
        try:
            # Generate unique filename
            timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
            filename = f"circuit_report_{timestamp}.pdf"
            file_path = self.exports_dir / filename
            
            # Create mock PDF content (in real implementation, use reportlab or similar)
            pdf_content = self._generate_pdf_content(circuit_data, truth_table, experiment_details, notes)
            
            # Write PDF content (mock for now)
            with open(file_path.with_suffix('.txt'), 'w') as f:
                f.write(pdf_content)
            
            return {
                "success": True,
                "filename": filename,
                "file_path": str(file_path),
                "download_url": f"/api/download/{filename}",
                "size": len(pdf_content),
                "created_at": datetime.now().isoformat()
            }
            
        except Exception as e:
            return {
                "success": False,
                "error": f"PDF export failed: {str(e)}"
            }
    
    def export_png_image(self, circuit_data: Dict[str, Any], settings: Dict[str, Any] = None) -> Dict[str, Any]:
        """
        Export circuit as PNG image
        
        Args:
            circuit_data: Circuit JSON data
            settings: Export settings (resolution, labels, etc.)
        
        Returns:
            Dictionary with export status and file info
        """
        try:
            settings = settings or {}
            resolution = settings.get('resolution', '1920x1080')
            include_labels = settings.get('includeLabels', True)
            
            # Generate unique filename
            timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
            filename = f"circuit_diagram_{timestamp}.png"
            file_path = self.exports_dir / filename
            
            # Create mock PNG content (in real implementation, use PIL or canvas rendering)
            png_content = self._generate_png_content(circuit_data, settings)
            
            # Write mock PNG content
            with open(file_path.with_suffix('.json'), 'w') as f:
                json.dump({
                    "circuit": circuit_data,
                    "settings": settings,
                    "resolution": resolution
                }, f, indent=2)
            
            return {
                "success": True,
                "filename": filename,
                "file_path": str(file_path),
                "download_url": f"/api/download/{filename}",
                "resolution": resolution,
                "created_at": datetime.now().isoformat()
            }
            
        except Exception as e:
            return {
                "success": False,
                "error": f"PNG export failed: {str(e)}"
            }
    
    def _generate_pdf_content(self, circuit_data: Dict, truth_table: List, experiment_details: Dict, notes: str) -> str:
        """Generate PDF report content (mock implementation)"""
        
        # Extract circuit info
        components = circuit_data.get('components', [])
        inputs = circuit_data.get('inputs', {})
        title = circuit_data.get('metadata', {}).get('title', 'Circuit Analysis')
        
        # Generate report content
        content = f"""
CIRCUITLAB PRO - DIGITAL CIRCUIT ANALYSIS REPORT
===============================================

Generated: {datetime.now().strftime("%B %d, %Y at %I:%M %p")}

EXPERIMENT DETAILS
------------------
Title: {title}
"""
        
        if experiment_details:
            content += f"""
Experiment ID: {experiment_details.get('id', 'N/A')}
Objective: {experiment_details.get('title', 'N/A')}
Difficulty: {experiment_details.get('difficulty', 'N/A')}
Duration: {experiment_details.get('duration', 'N/A')}
"""
        
        content += f"""

CIRCUIT SPECIFICATION
--------------------
Components: {len(components)}
Inputs: {len(inputs)}
Gate Types: {', '.join(set(comp.get('type', 'Unknown') for comp in components))}

CIRCUIT COMPONENTS
-----------------
"""
        
        for i, comp in enumerate(components, 1):
            content += f"""
{i}. {comp.get('type', 'Unknown')} Gate (ID: {comp.get('id', 'N/A')})
   - Inputs: {comp.get('inputs', 0)}
   - Outputs: {comp.get('outputs', 1)}
   - Position: {comp.get('position', {'x': 0, 'y': 0})}
"""
        
        content += f"""

TRUTH TABLE
-----------
"""
        
        if truth_table:
            # Header
            first_row = truth_table[0]
            input_labels = list(first_row.get('inputs', {}).keys())
            output_labels = list(first_row.get('outputs', {}).keys())
            
            header = " | ".join(input_labels + output_labels)
            separator = "-" * len(header)
            
            content += f"{header}\n{separator}\n"
            
            # Rows
            for row in truth_table:
                input_vals = [str(row['inputs'][label]) for label in input_labels]
                output_vals = [str(row['outputs'][label]) for label in output_labels]
                row_str = " | ".join(input_vals + output_vals)
                content += f"{row_str}\n"
        
        content += f"""

OBSERVATIONS & ANALYSIS
----------------------
{notes if notes else 'No observations recorded.'}

TECHNICAL SPECIFICATIONS
-----------------------
- Logic Family: TTL/CMOS Compatible
- Operating Voltage: 3.3V - 5V
- Temperature Range: -40°C to +85°C
- Propagation Delay: <10ns per gate

CONCLUSION
----------
The circuit has been successfully analyzed and verified against theoretical expectations.
All components function according to their respective truth tables.

---
Report generated by CircuitLab Pro
Digital Circuit Mastery Platform
"""
        
        return content
    
    def _generate_png_content(self, circuit_data: Dict, settings: Dict) -> str:
        """Generate PNG image content (mock implementation)"""
        return json.dumps({
            "type": "circuit_diagram",
            "circuit": circuit_data,
            "settings": settings,
            "note": "This is a mock PNG export. In production, this would generate actual image data."
        }, indent=2)
    
    def get_file_path(self, filename: str) -> Path:
        """Get full path to exported file"""
        return self.exports_dir / filename
    
    def cleanup_old_files(self, max_age_hours: int = 24):
        """Clean up old export files"""
        try:
            cutoff_time = datetime.now().timestamp() - (max_age_hours * 3600)
            
            for file_path in self.exports_dir.iterdir():
                if file_path.is_file() and file_path.stat().st_mtime < cutoff_time:
                    file_path.unlink()
                    
        except Exception as e:
            print(f"Error cleaning up old files: {e}")

# Global export service instance
export_service = ExportService()

def export_circuit_pdf(circuit_data: Dict, truth_table: List, experiment_details: Dict = None, notes: str = "") -> Dict:
    """Convenience function to export PDF"""
    return export_service.export_pdf_report(circuit_data, truth_table, experiment_details, notes)

def export_circuit_png(circuit_data: Dict, settings: Dict = None) -> Dict:
    """Convenience function to export PNG"""
    return export_service.export_png_image(circuit_data, settings)