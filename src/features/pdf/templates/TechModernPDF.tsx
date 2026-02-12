import {
  Document,
  Page,
  View,
  Text,
  StyleSheet,
} from '@react-pdf/renderer';
import { type CVData } from '@/shared/types/cv';

const styles = StyleSheet.create({
  page: {
    flexDirection: 'row',
    fontSize: 11,
    fontFamily: 'Helvetica',
    backgroundColor: '#f9fafb',
  },
  sidebar: {
    width: '35%',
    backgroundColor: '#10b981',
    padding: 30,
    color: '#ffffff',
  },
  sidebarAccent: {
    position: 'absolute',
    left: 0,
    top: 0,
    width: 4,
    height: '100%',
    backgroundColor: '#34d399',
  },
  mainContent: {
    flex: 1,
    padding: 30,
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 6,
    marginTop: 10,
  },
  title: {
    fontSize: 12,
    color: '#d1fae5',
    marginBottom: 15,
  },
  sidebarSection: {
    marginBottom: 20,
  },
  sidebarTitle: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#d1fae5',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  contactItem: {
    fontSize: 9,
    color: '#ffffff',
    marginBottom: 5,
    lineHeight: 1.4,
  },
  skillChip: {
    backgroundColor: '#d1fae5',
    color: '#065f46',
    padding: '5 10',
    borderRadius: 12,
    fontSize: 9,
    marginBottom: 6,
    fontWeight: 'bold',
  },
  languageItem: {
    fontSize: 10,
    color: '#ffffff',
    marginBottom: 6,
  },
  languageLevel: {
    fontSize: 8,
    color: '#a7f3d0',
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#10b981',
    marginBottom: 10,
    paddingBottom: 5,
    borderBottom: '2pt solid #10b981',
  },
  summary: {
    fontSize: 11,
    lineHeight: 1.6,
    color: '#374151',
    textAlign: 'justify',
    backgroundColor: '#ffffff',
    padding: 12,
    borderRadius: 6,
    borderLeft: '3pt solid #10b981',
  },
  experienceItem: {
    marginBottom: 15,
    backgroundColor: '#ffffff',
    padding: 12,
    borderRadius: 6,
  },
  jobHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  jobTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#111827',
  },
  company: {
    fontSize: 10,
    color: '#059669',
    marginBottom: 4,
  },
  dateRange: {
    fontSize: 9,
    color: '#6b7280',
    backgroundColor: '#d1fae5',
    padding: '3 8',
    borderRadius: 4,
  },
  description: {
    fontSize: 10,
    lineHeight: 1.5,
    color: '#4b5563',
  },
  achievements: {
    marginTop: 6,
    backgroundColor: '#ecfdf5',
    padding: 8,
    borderRadius: 4,
  },
  achievement: {
    fontSize: 10,
    color: '#065f46',
    marginBottom: 2,
    paddingLeft: 10,
  },
  projectCard: {
    backgroundColor: '#ffffff',
    padding: 12,
    borderRadius: 6,
    marginBottom: 10,
    borderTop: '3pt solid #34d399',
  },
  projectName: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#059669',
    marginBottom: 4,
  },
  projectDescription: {
    fontSize: 10,
    color: '#4b5563',
    lineHeight: 1.4,
    marginBottom: 4,
  },
  techStack: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
    marginTop: 4,
  },
  techTag: {
    backgroundColor: '#d1fae5',
    color: '#065f46',
    padding: '2 6',
    borderRadius: 3,
    fontSize: 8,
  },
});

interface TechModernPDFProps {
  data: CVData;
}

export const TechModernPDF = ({ data }: TechModernPDFProps) => {
  const { personalInfo, summary, experience, education, skills, languages, projects, certifications } = data;

  const formatDateRange = (start: string, end?: string, isCurrent?: boolean) => {
    const formatDate = (dateStr: string) => {
      const date = new Date(dateStr);
      return date.toLocaleDateString('es-ES', { month: 'short', year: 'numeric' });
    };

    const startFormatted = formatDate(start);
    const endFormatted = end && !isCurrent ? formatDate(end) : 'Presente';
    return `${startFormatted} - ${endFormatted}`;
  };

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Sidebar */}
        <View style={styles.sidebar}>
          <View style={styles.sidebarAccent} />
          
          <Text style={styles.name}>
            {personalInfo.firstName}
          </Text>
          <Text style={styles.name}>
            {personalInfo.lastName}
          </Text>
          {personalInfo.title && <Text style={styles.title}>{personalInfo.title}</Text>}

          {/* Contact */}
          <View style={styles.sidebarSection}>
            <Text style={styles.sidebarTitle}>Contacto</Text>
            {personalInfo.email && <Text style={styles.contactItem}>{personalInfo.email}</Text>}
            {personalInfo.phone && <Text style={styles.contactItem}>{personalInfo.phone}</Text>}
            {personalInfo.location && <Text style={styles.contactItem}>{personalInfo.location}</Text>}
            {personalInfo.github && <Text style={styles.contactItem}>{personalInfo.github}</Text>}
            {personalInfo.linkedin && <Text style={styles.contactItem}>{personalInfo.linkedin}</Text>}
          </View>

          {/* Skills */}
          {skills.length > 0 && (
            <View style={styles.sidebarSection}>
              <Text style={styles.sidebarTitle}>Habilidades</Text>
              {skills.map((skill) => (
                <View key={skill.id} style={styles.skillChip}>
                  <Text>{skill.name}</Text>
                </View>
              ))}
            </View>
          )}

          {/* Languages */}
          {languages.length > 0 && (
            <View style={styles.sidebarSection}>
              <Text style={styles.sidebarTitle}>Idiomas</Text>
              {languages.map((lang) => (
                <View key={lang.id} style={{ marginBottom: 6 }}>
                  <Text style={styles.languageItem}>{lang.name}</Text>
                  <Text style={styles.languageLevel}>{lang.level}</Text>
                </View>
              ))}
            </View>
          )}

          {/* Certifications */}
          {certifications && certifications.length > 0 && (
            <View style={styles.sidebarSection}>
              <Text style={styles.sidebarTitle}>Certificaciones</Text>
              {certifications.map((cert) => (
                <View key={cert.id} style={{ marginBottom: 8 }}>
                  <Text style={styles.contactItem}>{cert.name}</Text>
                  <Text style={styles.languageLevel}>{cert.issuer}</Text>
                </View>
              ))}
            </View>
          )}
        </View>

        {/* Main Content */}
        <View style={styles.mainContent}>
          {/* Summary */}
          {summary && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Resumen Profesional</Text>
              <Text style={styles.summary}>{summary}</Text>
            </View>
          )}

          {/* Projects */}
          {projects && projects.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Proyectos Destacados</Text>
              {projects.slice(0, 3).map((project) => (
                <View key={project.id} style={styles.projectCard}>
                  <Text style={styles.projectName}>{project.name}</Text>
                  <Text style={styles.projectDescription}>{project.description}</Text>
                  {project.technologies && project.technologies.length > 0 && (
                    <View style={styles.techStack}>
                      {project.technologies.map((tech, idx) => (
                        <View key={idx} style={styles.techTag}>
                          <Text>{tech}</Text>
                        </View>
                      ))}
                    </View>
                  )}
                </View>
              ))}
            </View>
          )}

          {/* Experience */}
          {experience.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Experiencia Profesional</Text>
              {experience.map((exp) => (
                <View key={exp.id} style={styles.experienceItem}>
                  <View style={styles.jobHeader}>
                    <View>
                      <Text style={styles.jobTitle}>{exp.position}</Text>
                      <Text style={styles.company}>{exp.company}</Text>
                    </View>
                    <Text style={styles.dateRange}>
                      {formatDateRange(exp.startDate, exp.endDate, exp.isCurrent)}
                    </Text>
                  </View>
                  <Text style={styles.description}>{exp.description}</Text>
                  {exp.achievements && exp.achievements.length > 0 && (
                    <View style={styles.achievements}>
                      {exp.achievements.map((achievement, idx) => (
                        <Text key={idx} style={styles.achievement}>
                          ▸ {achievement}
                        </Text>
                      ))}
                    </View>
                  )}
                </View>
              ))}
            </View>
          )}

          {/* Education */}
          {education.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Educación</Text>
              {education.map((edu) => (
                <View key={edu.id} style={styles.experienceItem}>
                  <View style={styles.jobHeader}>
                    <View>
                      <Text style={styles.jobTitle}>
                        {edu.degree} en {edu.field}
                      </Text>
                      <Text style={styles.company}>{edu.institution}</Text>
                    </View>
                    <Text style={styles.dateRange}>
                      {formatDateRange(edu.startDate, edu.endDate, edu.isCurrent)}
                    </Text>
                  </View>
                  {edu.grade && <Text style={styles.description}>Calificación: {edu.grade}</Text>}
                </View>
              ))}
            </View>
          )}
        </View>
      </Page>
    </Document>
  );
};
