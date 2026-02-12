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
    padding: 0,
    fontSize: 11,
    fontFamily: 'Helvetica',
    backgroundColor: '#ffffff',
  },
  header: {
    backgroundColor: '#ec4899',
    padding: 30,
    marginBottom: 25,
  },
  headerGradient: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 150,
    height: 150,
    backgroundColor: '#8b5cf6',
    opacity: 0.3,
    borderBottomLeftRadius: 100,
  },
  name: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 6,
  },
  title: {
    fontSize: 16,
    color: '#fce7f3',
    marginBottom: 12,
  },
  contactInfo: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 15,
    fontSize: 9,
    color: '#fce7f3',
  },
  content: {
    paddingHorizontal: 40,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ec4899',
    marginBottom: 10,
    paddingBottom: 5,
    borderBottom: '2pt solid #fce7f3',
  },
  summary: {
    fontSize: 11,
    lineHeight: 1.6,
    color: '#1f2937',
    textAlign: 'justify',
    backgroundColor: '#fef3c7',
    padding: 12,
    borderRadius: 8,
    borderLeft: '4pt solid #f59e0b',
  },
  experienceItem: {
    marginBottom: 15,
    paddingLeft: 15,
    borderLeft: '3pt solid #8b5cf6',
  },
  jobHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  jobTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#8b5cf6',
  },
  company: {
    fontSize: 11,
    color: '#1f2937',
    marginBottom: 3,
  },
  dateRange: {
    fontSize: 9,
    color: '#6b7280',
    backgroundColor: '#f3e8ff',
    padding: '3 8',
    borderRadius: 4,
  },
  description: {
    fontSize: 10,
    lineHeight: 1.5,
    color: '#4b5563',
    marginTop: 4,
  },
  achievements: {
    marginTop: 6,
    backgroundColor: '#fef3c7',
    padding: 8,
    borderRadius: 4,
  },
  achievement: {
    fontSize: 10,
    color: '#92400e',
    marginBottom: 3,
    paddingLeft: 10,
  },
  projectsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  projectCard: {
    width: '48%',
    backgroundColor: '#fce7f3',
    padding: 12,
    borderRadius: 8,
    borderTop: '3pt solid #ec4899',
  },
  projectName: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#be185d',
    marginBottom: 4,
  },
  projectDescription: {
    fontSize: 9,
    color: '#4b5563',
    lineHeight: 1.4,
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  skillTag: {
    backgroundColor: '#f3e8ff',
    color: '#6b21a8',
    padding: '6 12',
    borderRadius: 15,
    fontSize: 10,
    fontWeight: 'bold',
  },
  twoColumn: {
    flexDirection: 'row',
    gap: 20,
  },
  column: {
    flex: 1,
  },
});

interface CreativeDesignerPDFProps {
  data: CVData;
}

export const CreativeDesignerPDF = ({ data }: CreativeDesignerPDFProps) => {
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
        {/* Creative Header */}
        <View style={styles.header}>
          <View style={styles.headerGradient} />
          <Text style={styles.name}>
            {personalInfo.firstName} {personalInfo.lastName}
          </Text>
          {personalInfo.title && <Text style={styles.title}>{personalInfo.title}</Text>}
          <View style={styles.contactInfo}>
            {personalInfo.email && <Text>{personalInfo.email}</Text>}
            {personalInfo.phone && <Text>{personalInfo.phone}</Text>}
            {personalInfo.location && <Text>{personalInfo.location}</Text>}
            {personalInfo.website && <Text>{personalInfo.website}</Text>}
          </View>
        </View>

        <View style={styles.content}>
          {/* Summary */}
          {summary && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Sobre Mí</Text>
              <Text style={styles.summary}>{summary}</Text>
            </View>
          )}

          {/* Projects - destacados primero para perfil creativo */}
          {projects && projects.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Proyectos Destacados</Text>
              <View style={styles.projectsGrid}>
                {projects.slice(0, 4).map((project) => (
                  <View key={project.id} style={styles.projectCard}>
                    <Text style={styles.projectName}>{project.name}</Text>
                    <Text style={styles.projectDescription}>{project.description}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* Experience */}
          {experience.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Experiencia</Text>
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
                          ★ {achievement}
                        </Text>
                      ))}
                    </View>
                  )}
                </View>
              ))}
            </View>
          )}

          {/* Skills & Education - Two columns */}
          <View style={styles.twoColumn}>
            {/* Skills */}
            {skills.length > 0 && (
              <View style={[styles.section, styles.column]}>
                <Text style={styles.sectionTitle}>Habilidades</Text>
                <View style={styles.skillsContainer}>
                  {skills.map((skill) => (
                    <View key={skill.id} style={styles.skillTag}>
                      <Text>{skill.name}</Text>
                    </View>
                  ))}
                </View>
              </View>
            )}

            {/* Education */}
            {education.length > 0 && (
              <View style={[styles.section, styles.column]}>
                <Text style={styles.sectionTitle}>Educación</Text>
                {education.map((edu) => (
                  <View key={edu.id} style={{ marginBottom: 10 }}>
                    <Text style={styles.jobTitle}>
                      {edu.degree} en {edu.field}
                    </Text>
                    <Text style={styles.company}>{edu.institution}</Text>
                    <Text style={styles.description}>
                      {formatDateRange(edu.startDate, edu.endDate, edu.isCurrent)}
                    </Text>
                  </View>
                ))}
              </View>
            )}
          </View>
        </View>
      </Page>
    </Document>
  );
};
